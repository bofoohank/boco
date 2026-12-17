package run.boco.mobile.wear

import android.app.Application
import run.boco.mobile.wear.core.WatchAvatarFiles
import run.boco.mobile.wear.core.WatchKeychain
import run.boco.mobile.wear.core.WearHaptics
import run.boco.mobile.wear.data.WearPreferences
import run.boco.mobile.wear.surface.WearSurfaces

class WearApplication : Application() {
  override fun onCreate() {
    super.onCreate()
    WearPreferences.install(this)
    WatchKeychain.install(this)
    WatchAvatarFiles.install(this)
    WearHaptics.install(this)
    WearSurfaces.install(this)
  }
}
