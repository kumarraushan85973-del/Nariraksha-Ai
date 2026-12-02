package com.narirakshaai

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import java.util.concurrent.atomic.AtomicBoolean

class NariRakshaModule(
  private val reactContext: ReactApplicationContext
) : ReactContextBaseJavaModule(reactContext) {

  override fun getName(): String = "NariRakshaNative"

  private val preferences by lazy {
    reactContext.getSharedPreferences("nariraksha_safety", Context.MODE_PRIVATE)
  }

  @ReactMethod
  fun getContacts(promise: Promise) {
    promise.resolve(preferences.getString("trusted_contacts", "[]") ?: "[]")
  }

  @ReactMethod
  fun saveContacts(json: String, promise: Promise) {
    try {
      preferences.edit().putString("trusted_contacts", json).apply()
      promise.resolve(true)
    } catch (error: Exception) {
      promise.reject("CONTACT_SAVE_FAILED", "Could not save trusted contacts.", error)
    }
  }

  @ReactMethod
  fun getAlertHistory(promise: Promise) {
    promise.resolve(preferences.getString("alert_history", "[]") ?: "[]")
  }

  @ReactMethod
  fun saveAlertHistory(json: String, promise: Promise) {
    try {
      preferences.edit().putString("alert_history", json).apply()
      promise.resolve(true)
    } catch (error: Exception) {
      promise.reject("HISTORY_SAVE_FAILED", "Could not save alert history.", error)
    }
  }

  @ReactMethod
  fun getCurrentLocation(promise: Promise) {
    val hasFine = reactContext.checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
    val hasCoarse = reactContext.checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED

    if (!hasFine && !hasCoarse) {
      promise.reject("LOCATION_PERMISSION_DENIED", "Location permission has not been granted.")
      return
    }

    val manager = reactContext.getSystemService(Context.LOCATION_SERVICE) as LocationManager
    val providers = manager.getProviders(true).filter { provider ->
      provider == LocationManager.NETWORK_PROVIDER ||
        (hasFine && provider == LocationManager.GPS_PROVIDER)
    }

    if (providers.isEmpty()) {
      promise.reject("LOCATION_UNAVAILABLE", "Location services are turned off.")
      return
    }

    val cached = providers.mapNotNull { provider ->
      try {
        manager.getLastKnownLocation(provider)
      } catch (_: SecurityException) {
        null
      }
    }.maxByOrNull { it.time }

    val settled = AtomicBoolean(false)
    val handler = Handler(Looper.getMainLooper())
    var listener: LocationListener? = null

    fun finish(location: Location?) {
      if (!settled.compareAndSet(false, true)) return
      handler.removeCallbacksAndMessages(null)
      try {
        listener?.let { manager.removeUpdates(it) }
      } catch (_: Exception) {
        // The location request may already have ended.
      }

      if (location == null) {
        promise.reject("LOCATION_UNAVAILABLE", "Could not get a device location. Please try again outdoors.")
      } else {
        val result = Arguments.createMap()
        result.putDouble("latitude", location.latitude)
        result.putDouble("longitude", location.longitude)
        result.putDouble("accuracy", location.accuracy.toDouble())
        result.putDouble("timestamp", location.time.toDouble())
        promise.resolve(result)
      }
    }

    listener = object : LocationListener {
      override fun onLocationChanged(location: Location) {
        finish(location)
      }

      override fun onProviderEnabled(provider: String) = Unit
      override fun onProviderDisabled(provider: String) = Unit
      @Suppress("DEPRECATION")
      override fun onStatusChanged(provider: String?, status: Int, extras: Bundle?) = Unit
    }

    handler.postDelayed({
      val recentCached = cached?.takeIf { System.currentTimeMillis() - it.time < 10 * 60 * 1000 }
      finish(recentCached)
    }, 12000L)

    try {
      providers.forEach { provider ->
        listener?.let { manager.requestLocationUpdates(provider, 0L, 0f, it, Looper.getMainLooper()) }
      }
    } catch (error: SecurityException) {
      finish(null)
    } catch (error: Exception) {
      finish(cached)
    }
  }
}
