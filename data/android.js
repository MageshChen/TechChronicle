window.DATA = window.DATA || {};
DATA["android"] = {
  "name": "Android",
  "releases": [
    {
      "version": "1.0",
      "versionOrder": 1,
      "changes": [
        {
          "topics": [
            "Android 1.0",
            "API level 1",
            "SDK",
            "Android Market"
          ],
          "type": "added",
          "code": "<!-- Example app component declaration from the Android manifest -->\n<application android:label=\"Example\">\n    <activity android:name=\".MainActivity\" />\n</application>",
          "notes": "Android 1.0 established the first public platform API and the first stable SDK target. The launch materials describe the Android Market beta as the initial distribution channel for third-party apps.",
          "title": "First public Android platform and SDK"
        },
        {
          "topics": [
            "API level",
            "framework",
            "Intent",
            "Activity"
          ],
          "type": "added",
          "code": "// Historical example only; requires an Android SDK/device to run\nIntent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(\"https://example.com\"));\nstartActivity(intent);",
          "notes": "The platform shipped the framework app model that later releases extended. Android documentation identifies this as API level 1, the base API inherited by later platform versions.",
          "title": "Application framework baseline"
        }
      ],
      "date": "unknown",
      "releaseMonth": "2008-09",
      "sources": [
        "https://android-developers.googleblog.com/2008/09/announcing-android-10-sdk-release-1.html",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ],
      "lts": false
    },
    {
      "version": "1.1",
      "versionOrder": 2,
      "changes": [
        {
          "topics": [
            "Android 1.1",
            "platform update",
            "API compatibility"
          ],
          "type": "changed",
          "code": "",
          "notes": "Android 1.1 was the first update to the platform. Google described its API additions as small and useful; apps built with the 1.0 SDK continued to run on 1.1. The original announcement does not enumerate the additions, so this entry avoids guessing at individual APIs.",
          "title": "First Android platform update"
        }
      ],
      "date": "unknown",
      "releaseMonth": "2009-02",
      "sources": [
        "https://android-developers.googleblog.com/2009/02/android-11-sdk-release-1-now-available.html",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ],
      "lts": false
    },
    {
      "version": "1.5",
      "versionOrder": 3,
      "changes": [
        {
          "topics": [
            "soft keyboard",
            "input method",
            "IME"
          ],
          "type": "added",
          "code": "<!-- Android 1.5 manifest hardware-feature filtering example -->\n<uses-configuration android:reqTouchScreen=\"finger\" />",
          "notes": "The platform added an input-method framework for on-screen and downloadable keyboards, alongside text prediction support.",
          "title": "Soft keyboards and input methods"
        },
        {
          "topics": [
            "widgets",
            "AppWidget",
            "live folders"
          ],
          "type": "added",
          "code": "",
          "notes": "Applications could provide home-screen widgets and live folders, moving app information and shortcuts onto the launcher.",
          "title": "Home-screen widgets and live folders"
        },
        {
          "topics": [
            "video recording",
            "AsyncTask",
            "background work"
          ],
          "type": "added",
          "code": "// Historical Android API sketch; SDK-specific and not run\nnew AsyncTask<Void, Void, String>() {\n    protected String doInBackground(Void... args) { return loadData(); }\n    protected void onPostExecute(String data) { show(data); }\n}.execute();",
          "notes": "Android 1.5 added video-recording APIs and the AsyncTask helper for work that runs off the UI thread and publishes results back to it.",
          "title": "Video recording and background work"
        }
      ],
      "date": "unknown",
      "releaseMonth": "2009-04",
      "sources": [
        "https://developer.android.com/about/versions/android-1.5-highlights",
        "https://android-developers.googleblog.com/2009/04/getting-ready-for-android-15.html",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ],
      "lts": false
    },
    {
      "version": "1.6",
      "versionOrder": 4,
      "changes": [
        {
          "topics": [
            "screen sizes",
            "density",
            "compatibility"
          ],
          "type": "added",
          "code": "<!-- Declare screen support in the historical manifest model -->\n<supports-screens android:smallScreens=\"true\" android:normalScreens=\"true\" />",
          "notes": "Android 1.6 added framework support for additional screen resolutions and screen-size compatibility, widening the device configurations apps could target.",
          "title": "Support for more screen sizes and densities"
        },
        {
          "topics": [
            "gesture",
            "TextToSpeech",
            "Quick Search Box",
            "CDMA"
          ],
          "type": "added",
          "code": "TextToSpeech tts = new TextToSpeech(this, status -> {\n    if (status == TextToSpeech.SUCCESS) tts.speak(\"Ready\", TextToSpeech.QUEUE_FLUSH, null);\n});",
          "notes": "New developer technologies included gesture APIs, a text-to-speech engine and integration with Quick Search Box; the release also added CDMA telephony APIs.",
          "title": "Gesture, text-to-speech and search APIs"
        }
      ],
      "date": "unknown",
      "releaseMonth": "2009-09",
      "sources": [
        "https://developer.android.com/about/versions/android-1.6-highlights",
        "https://android-developers.googleblog.com/2009/09/android-16-sdk-is-here.html",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ],
      "lts": false
    },
    {
      "version": "2.0",
      "versionOrder": 5,
      "changes": [
        {
          "topics": [
            "accounts",
            "Exchange",
            "sync adapters",
            "Quick Contact"
          ],
          "type": "added",
          "code": "AccountManager accounts = AccountManager.get(this);\nAccount[] available = accounts.getAccounts();\nSystem.out.println(available.length);",
          "notes": "Android 2.0 added multiple account support, Exchange synchronization, and APIs for apps to synchronize data from additional sources. Quick Contact exposed communication actions from contact images.",
          "title": "Multiple accounts and synchronization adapters"
        },
        {
          "topics": [
            "Bluetooth 2.1",
            "camera",
            "flash",
            "Quick Contact"
          ],
          "type": "added",
          "code": "",
          "notes": "The release added Bluetooth 2.1 and APIs for Bluetooth connections, plus camera support for flash, digital zoom, scene modes, white balance and macro focus.",
          "title": "Bluetooth and camera capabilities"
        }
      ],
      "date": "unknown",
      "releaseMonth": "2009-10",
      "sources": [
        "https://developer.android.com/about/versions/android-2.0-highlights",
        "https://android-developers.googleblog.com/2009/10/announcing-android-20-support-in-sdk.html",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ],
      "lts": false
    },
    {
      "version": "2.0.1",
      "versionOrder": 6,
      "changes": [
        {
          "topics": [
            "incremental update",
            "API level 6",
            "maintenance"
          ],
          "type": "changed",
          "code": "",
          "notes": "Android 2.0.1 was identified as an incremental update (API level 6) in the Android version-code reference. The source does not describe a broad new feature set.",
          "title": "Incremental platform update"
        }
      ],
      "date": "unknown",
      "releaseMonth": "2009-12",
      "sources": [
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ],
      "lts": false
    },
    {
      "version": "2.1",
      "versionOrder": 7,
      "changes": [
        {
          "topics": [
            "live wallpapers",
            "wallpaper service",
            "API level 7"
          ],
          "type": "added",
          "code": "<!-- Historical Android 2.1 feature declaration -->\n<uses-sdk android:minSdkVersion=\"7\" />\n<uses-feature android:name=\"android.software.live_wallpaper\" />",
          "notes": "Live wallpapers introduced animated, interactive home-screen backgrounds. Apps could declare the live-wallpaper feature so compatible devices and stores could identify them.",
          "title": "Live wallpapers"
        }
      ],
      "date": "unknown",
      "releaseMonth": "2010-01",
      "sources": [
        "https://android-developers.googleblog.com/2010/02/live-wallpapers.html",
        "https://android-developers.googleblog.com/2010/01/android-21-sdk.html",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ],
      "lts": false
    },
    {
      "version": "2.2",
      "versionOrder": 8,
      "changes": [
        {
          "topics": [
            "Dalvik",
            "JIT",
            "performance"
          ],
          "type": "changed",
          "code": "",
          "notes": "Android 2.2 introduced a Dalvik just-in-time compiler, with Google reporting faster CPU-bound app execution. The release also updated memory reclamation and browser JavaScript performance.",
          "title": "Dalvik JIT and runtime performance"
        },
        {
          "topics": [
            "backup APIs",
            "C2DM",
            "cloud messaging",
            "hotspot",
            "tethering"
          ],
          "type": "added",
          "code": "<!-- Register a BackupAgentHelper subclass in AndroidManifest.xml -->\n<application android:backupAgent=\".AppBackupAgent\">\n</application>",
          "notes": "The platform added app backup and restore APIs and Android Cloud to Device Messaging. Supported phones could also share a mobile connection as a Wi-Fi hotspot or USB tether.",
          "title": "Backup, cloud messaging and portable hotspot"
        }
      ],
      "date": "unknown",
      "releaseMonth": "2010-05",
      "sources": [
        "https://developer.android.com/about/versions/android-2.2-highlights",
        "https://android-developers.googleblog.com/2010/05/android-22-and-developers-goodies.html",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ],
      "lts": false
    },
    {
      "version": "2.3",
      "versionOrder": 9,
      "changes": [
        {
          "topics": [
            "NFC",
            "SIP",
            "gyroscope",
            "rotation vector"
          ],
          "type": "added",
          "code": "NfcAdapter adapter = NfcAdapter.getDefaultAdapter(this);\nif (adapter != null) {\n    // Register foreground dispatch for discovered NFC tags.\n}",
          "notes": "Android 2.3 added framework APIs for reading NFC tags, SIP-based internet calling, and newer sensors such as gyroscope and rotation vector. Android 2.3.3 later expanded NFC tag writing and peer-to-peer connections.",
          "title": "NFC, SIP calling and sensors"
        },
        {
          "topics": [
            "NativeActivity",
            "OpenSL ES",
            "WebM",
            "VP8",
            "multiple cameras"
          ],
          "type": "added",
          "code": "",
          "notes": "The release added NativeActivity for native-code lifecycle handling, support for multiple cameras, OpenSL ES audio, and VP8/WebM media.",
          "title": "Native activity and richer media"
        }
      ],
      "date": "unknown",
      "releaseMonth": "2010-12",
      "sources": [
        "https://developer.android.com/about/versions/android-2.3-highlights",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ],
      "lts": false
    },
    {
      "version": "2.3.3",
      "versionOrder": 10,
      "changes": [
        {
          "topics": [
            "NFC",
            "tag writing",
            "peer-to-peer",
            "API level 10"
          ],
          "type": "added",
          "code": "// NFC write and peer-to-peer support depends on device hardware.\n// Use the Android 2.3.3 NFC APIs after checking adapter/tag capabilities.",
          "notes": "The Android 2.3.3 API update extended NFC beyond reading: apps could write to tags and set up peer-to-peer connections with other NFC devices, subject to device hardware support.",
          "title": "NFC tag writing and peer-to-peer"
        }
      ],
      "date": "unknown",
      "releaseMonth": "2011-02",
      "sources": [
        "https://developer.android.com/about/versions/android-2.3-highlights",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ],
      "lts": false
    },
    {
      "version": "3.0",
      "date": "unknown",
      "lts": false,
      "versionOrder": 11,
      "releaseMonth": "2011-02",
      "changes": [
        {
          "topics": [
            "Honeycomb",
            "tablet UI",
            "fragments",
            "Action Bar"
          ],
          "title": "Tablet-first interface and fragments",
          "notes": "Honeycomb introduced a tablet-oriented system UI with a system bar and application Action Bar. Fragments let developers combine reusable screen sections into multi-pane layouts.",
          "type": "added",
          "code": "public class DetailsFragment extends Fragment {\n    // Reusable screen section hosted by an Activity.\n}"
        },
        {
          "topics": [
            "hardware acceleration",
            "RenderScript",
            "multicore",
            "graphics"
          ],
          "title": "Hardware graphics and multicore support",
          "notes": "The platform added hardware-accelerated 2D rendering, a new animation framework, RenderScript graphics, and system support for multicore processors.",
          "type": "added",
          "code": ""
        }
      ],
      "sources": [
        "https://developer.android.com/about/versions/android-3.0-highlights",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ]
    },
    {
      "version": "3.1",
      "date": "unknown",
      "lts": false,
      "versionOrder": 12,
      "releaseMonth": "2011-05",
      "changes": [
        {
          "topics": [
            "USB host",
            "USB accessories",
            "peripherals"
          ],
          "title": "USB host mode and accessories",
          "notes": "Android 3.1 added platform USB host and accessory support for connecting input devices, cameras, and other peripherals. Apps can discover attached devices and interact through USB APIs.",
          "type": "added",
          "code": "UsbManager manager = (UsbManager) getSystemService(Context.USB_SERVICE);\nMap<String, UsbDevice> devices = manager.getDeviceList();"
        },
        {
          "topics": [
            "widgets",
            "resizeable",
            "AppWidgetProvider"
          ],
          "title": "Resizable home-screen widgets",
          "notes": "Users could resize supported widgets horizontally or vertically. The widget provider can respond to size changes and adjust the displayed content.",
          "type": "added",
          "code": ""
        }
      ],
      "sources": [
        "https://developer.android.com/about/versions/android-3.1-highlights",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ]
    },
    {
      "version": "3.2",
      "date": "unknown",
      "lts": false,
      "versionOrder": 13,
      "releaseMonth": "2011-07",
      "changes": [
        {
          "topics": [
            "screen size",
            "sw600dp",
            "resource qualifiers",
            "tablets"
          ],
          "title": "Screen-size qualifiers for tablet layouts",
          "notes": "Honeycomb MR2 extended resource selection with width and smallest-width qualifiers, so apps could choose layouts for device geometry rather than only broad screen buckets.",
          "type": "added",
          "code": "res/layout/main.xml           <!-- phone layout -->\nres/layout-sw600dp/main.xml  <!-- layout when smallest width is 600dp -->"
        },
        {
          "topics": [
            "compatibility zoom",
            "tablets",
            "SD card",
            "Honeycomb MR2"
          ],
          "title": "Compatibility zoom and tablet refinements",
          "notes": "Android 3.2 refined Honeycomb for a wider range of tablets, including a compatibility zoom mode for fixed-size apps and media access from supported SD cards.",
          "type": "changed",
          "code": ""
        }
      ],
      "sources": [
        "https://android-developers.googleblog.com/2011/07/android-32-platform-and-updated-sdk.html",
        "https://android-developers.googleblog.com/2011/07/new-tools-for-managing-screen-sizes.html",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ]
    },
    {
      "version": "4.0",
      "date": "unknown",
      "lts": false,
      "versionOrder": 14,
      "releaseMonth": "2011-10",
      "changes": [
        {
          "topics": [
            "Ice Cream Sandwich",
            "phones",
            "tablets",
            "unified UI",
            "notifications"
          ],
          "title": "Unified phone and tablet interface",
          "notes": "Ice Cream Sandwich brought Honeycomb interface elements and APIs to phones and unified the UI framework across screen sizes. It added system-level virtual navigation, resizable widgets, richer notifications, and swipe-to-dismiss controls.",
          "type": "added",
          "code": ""
        },
        {
          "topics": [
            "TextureView",
            "accessibility",
            "Android Beam",
            "NFC"
          ],
          "title": "TextureView and richer platform APIs",
          "notes": "Android 4.0 added TextureView for rendering a texture within the regular view hierarchy, plus accessibility, social-sharing, calendar, and media APIs.",
          "type": "added",
          "code": "TextureView textureView = new TextureView(this);\nsetContentView(textureView);"
        }
      ],
      "sources": [
        "https://developer.android.com/about/versions/android-4.0-highlights",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ]
    },
    {
      "version": "4.1",
      "date": "unknown",
      "lts": false,
      "versionOrder": 15,
      "releaseMonth": "2012-07",
      "changes": [
        {
          "topics": [
            "notifications",
            "BigTextStyle",
            "widgets",
            "resizable"
          ],
          "title": "Expandable notifications and widget resizing",
          "notes": "Jelly Bean let apps create expanded BigText, BigInbox, and BigPicture notifications with actions. Home-screen widgets could resize and adapt their content to the available space.",
          "type": "added",
          "code": "Notification notification = new Notification.Builder(this)\n    .setStyle(new Notification.BigTextStyle().bigText(\"More detail\"))\n    .build();"
        },
        {
          "topics": [
            "vsync",
            "triple buffering",
            "media codecs",
            "USB audio",
            "MediaRouter"
          ],
          "title": "Smoother rendering and media APIs",
          "notes": "Android 4.1 aligned drawing and animation with vsync, added triple buffering and reduced touch latency, and expanded codec, USB audio, and media-routing APIs.",
          "type": "changed",
          "code": ""
        }
      ],
      "sources": [
        "https://developer.android.com/about/versions/jelly-bean",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ]
    },
    {
      "version": "4.2",
      "date": "unknown",
      "lts": false,
      "versionOrder": 16,
      "releaseMonth": "2012-11",
      "changes": [
        {
          "topics": [
            "multi-user",
            "tablets",
            "lock-screen widgets",
            "Photo Sphere"
          ],
          "title": "Multi-user tablets and lock-screen widgets",
          "notes": "Android 4.2 added multiple user accounts on tablets and allowed widgets on the lock screen. The platform also refreshed the camera stack and introduced Photo Sphere capture.",
          "type": "added",
          "code": ""
        },
        {
          "topics": [
            "Bluetooth",
            "audio latency",
            "AudioManager"
          ],
          "title": "New Bluetooth stack and low-latency audio",
          "notes": "The release replaced the prior Bluetooth stack with a stack developed with Broadcom and improved low-latency audio APIs for compatible devices.",
          "type": "changed",
          "code": "AudioManager audio = (AudioManager) getSystemService(Context.AUDIO_SERVICE);\nint rate = Integer.parseInt(audio.getProperty(AudioManager.PROPERTY_OUTPUT_SAMPLE_RATE));"
        }
      ],
      "sources": [
        "https://developer.android.com/about/versions/jelly-bean",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ]
    },
    {
      "version": "4.3",
      "date": "unknown",
      "lts": false,
      "versionOrder": 17,
      "releaseMonth": "2013-07",
      "changes": [
        {
          "topics": [
            "OpenGL ES 3.0",
            "graphics",
            "EGL"
          ],
          "title": "OpenGL ES 3.0",
          "notes": "Android 4.3 exposed OpenGL ES 3.0 through framework and native APIs on supported hardware, adding higher-end graphics features and standardized texture compression.",
          "type": "added",
          "code": ""
        },
        {
          "topics": [
            "Bluetooth LE",
            "Bluetooth Smart",
            "GATT",
            "restricted profiles"
          ],
          "title": "Bluetooth LE and restricted profiles",
          "notes": "The release added central-role Bluetooth Smart APIs for scanning and GATT communication, along with restricted profiles for shared devices such as tablets.",
          "type": "added",
          "code": "BluetoothManager manager = (BluetoothManager) getSystemService(Context.BLUETOOTH_SERVICE);\nBluetoothAdapter adapter = manager.getAdapter();"
        }
      ],
      "sources": [
        "https://developer.android.com/about/versions/jelly-bean",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ]
    },
    {
      "version": "4.4",
      "date": "unknown",
      "lts": false,
      "versionOrder": 18,
      "releaseMonth": "2013-10",
      "changes": [
        {
          "topics": [
            "low memory",
            "512 MB",
            "immersive mode",
            "memory tools"
          ],
          "title": "Lower-memory platform and immersive mode",
          "notes": "KitKat reduced memory use so Android could run smoothly on devices with 512 MB of RAM. It added immersive full-screen mode and improved memory tools for app developers.",
          "type": "changed",
          "code": "getWindow().getDecorView().setSystemUiVisibility(\n    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY\n    | View.SYSTEM_UI_FLAG_FULLSCREEN\n    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION);"
        },
        {
          "topics": [
            "Storage Access Framework",
            "ACTION_OPEN_DOCUMENT",
            "printing",
            "screen recording"
          ],
          "title": "Storage Access Framework and printing",
          "notes": "Apps gained standard document-open and create-document intents that work with installed document providers. Android also added platform printing APIs and screen recording tools.",
          "type": "added",
          "code": "Intent open = new Intent(Intent.ACTION_OPEN_DOCUMENT);\nopen.addCategory(Intent.CATEGORY_OPENABLE);\nopen.setType(\"application/pdf\");\nstartActivityForResult(open, REQUEST_CODE);"
        }
      ],
      "sources": [
        "https://developer.android.com/about/versions/kitkat",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ]
    },
    {
      "versionOrder": 19,
      "lts": false,
      "changes": [
        {
          "code": "",
          "topics": [
            "Android Wear",
            "KitKat Wearables",
            "API level 20"
          ],
          "title": "KitKat platform arrives on Android Wear",
          "type": "added",
          "notes": "Android 4.4W (API level 20) made the KitKat platform available for Android Wear devices. The official platform notes identify this as the initial Wear release; the change is specific to watches."
        }
      ],
      "sources": [
        "https://developer.android.com/tools/releases/platforms",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ],
      "date": "unknown",
      "version": "4.4W",
      "releaseMonth": "2014-06"
    },
    {
      "lts": false,
      "date": "unknown",
      "releaseMonth": "2014-11",
      "sources": [
        "https://developer.android.com/about/versions/lollipop",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ],
      "changes": [
        {
          "code": "",
          "notes": "Lollipop brought Material Design patterns and a new UI toolkit. It also made ART the runtime and added 64-bit platform support, with Java apps able to run as 64-bit processes on compatible hardware.",
          "topics": [
            "Material Design",
            "ART",
            "64-bit",
            "runtime"
          ],
          "title": "Material Design and ART",
          "type": "added"
        },
        {
          "code": "JobInfo job = new JobInfo.Builder(1, new ComponentName(this, SyncService.class))\n    .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)\n    .build();\njobScheduler.schedule(job);",
          "notes": "The release introduced JobScheduler for deferrable work and redesigned notifications for the lock screen and heads-up presentation. It also added document-centric tasks and Android TV support.",
          "topics": [
            "JobScheduler",
            "notifications",
            "lock screen",
            "Android TV"
          ],
          "title": "JobScheduler and redesigned notifications",
          "type": "added"
        }
      ],
      "version": "5.0",
      "versionOrder": 20
    },
    {
      "lts": false,
      "date": "unknown",
      "releaseMonth": "2015-03",
      "sources": [
        "https://developer.android.com/about/versions/lollipop",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ],
      "changes": [
        {
          "code": "SubscriptionManager subscriptions = SubscriptionManager.from(context);\nList<SubscriptionInfo> active = subscriptions.getActiveSubscriptionInfoList();",
          "notes": "Lollipop MR1 added platform support and APIs for devices with more than one SIM, including app access to subscription information and carrier services.",
          "topics": [
            "multiple SIM",
            "SubscriptionManager",
            "carrier services"
          ],
          "title": "Multiple SIM and carrier APIs",
          "type": "added"
        },
        {
          "code": "",
          "notes": "Android 5.1 refined platform media, telephony, and connectivity behavior as a maintenance feature update; these changes extended the Lollipop platform without changing its main design model.",
          "topics": [
            "Lollipop MR1",
            "media",
            "connectivity",
            "maintenance"
          ],
          "title": "Media and connectivity refinements",
          "type": "changed"
        }
      ],
      "version": "5.1",
      "versionOrder": 21
    },
    {
      "lts": false,
      "date": "unknown",
      "releaseMonth": "2015-10",
      "sources": [
        "https://developer.android.com/about/versions/marshmallow/android-6.0",
        "https://developer.android.com/about/versions/marshmallow/android-6.0-changes",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ],
      "changes": [
        {
          "code": "",
          "notes": "Marshmallow added idle-power features: Doze defers background activity while a device is unused, and App Standby limits work from apps the user has not recently used.",
          "topics": [
            "Doze",
            "App Standby",
            "power",
            "background work"
          ],
          "title": "Doze and App Standby",
          "type": "added"
        },
        {
          "code": "Intent share = new Intent(Intent.ACTION_SEND);\nshare.setType(\"text/plain\");\nshare.putExtra(Intent.EXTRA_TEXT, \"Hello\");",
          "notes": "Apps could offer a removable storage device as adopted internal storage on supported hardware. The release also added Direct Share targets and APIs for voice interactions and app links.",
          "topics": [
            "adoptable storage",
            "Direct Share",
            "voice interaction",
            "app links"
          ],
          "title": "Adoptable storage and direct sharing",
          "type": "added"
        }
      ],
      "version": "6.0",
      "versionOrder": 22
    },
    {
      "lts": false,
      "date": "unknown",
      "releaseMonth": "2016-08",
      "sources": [
        "https://developer.android.com/about/versions/nougat/android-7.0",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ],
      "changes": [
        {
          "code": "RemoteInput reply = new RemoteInput.Builder(\"reply_text\")\n    .setLabel(\"Reply\").build();\n// Attach reply to a Notification.Action with a PendingIntent.",
          "notes": "Nougat introduced split-screen multi-window on phones and tablets, plus bundled notifications and direct replies so messaging apps could accept a response from the notification shade.",
          "topics": [
            "multi-window",
            "split-screen",
            "notifications",
            "direct reply"
          ],
          "title": "Multi-window and notification actions",
          "type": "added"
        },
        {
          "code": "ConnectivityManager cm = (ConnectivityManager) getSystemService(CONNECTIVITY_SERVICE);\nboolean restricted = cm.isActiveNetworkMetered();",
          "notes": "Android 7.0 added Vulkan graphics support on capable devices, Data Saver APIs, multi-locale support, and APIs for apps to provide custom Quick Settings tiles.",
          "topics": [
            "Vulkan",
            "Data Saver",
            "Quick Settings tiles",
            "multi-locale"
          ],
          "title": "Vulkan, Data Saver and Quick Settings tiles",
          "type": "added"
        }
      ],
      "version": "7.0",
      "versionOrder": 23
    },
    {
      "lts": false,
      "date": "unknown",
      "releaseMonth": "2016-10",
      "sources": [
        "https://developer.android.com/about/versions/nougat/android-7.1",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ],
      "changes": [
        {
          "code": "",
          "notes": "Nougat MR1 let apps register static or dynamic shortcuts that appear when a user long-presses a supported launcher icon, linking directly to common actions.",
          "topics": [
            "app shortcuts",
            "launcher",
            "dynamic shortcuts"
          ],
          "title": "Launcher app shortcuts",
          "type": "added"
        },
        {
          "code": "<application android:icon=\"@mipmap/ic_launcher\"\n    android:roundIcon=\"@mipmap/ic_launcher_round\" />",
          "notes": "Android 7.1 added APIs for keyboards to provide images and other rich content, support for circular launcher icon resources, a storage-management intent, and VR thread-scheduling improvements.",
          "topics": [
            "image keyboard",
            "rich content",
            "round icons",
            "storage manager",
            "VR"
          ],
          "title": "Image keyboard content and round icons",
          "type": "added"
        }
      ],
      "version": "7.1",
      "versionOrder": 24
    },
    {
      "version": "8",
      "date": "2017-08",
      "releaseMonth": "2017-08",
      "lts": false,
      "changes": [
        {
          "title": "Notification channels",
          "notes": "Apps group notifications into channels whose behavior users can customize.",
          "code": "",
          "type": "added",
          "topics": [
            "Notification channels"
          ]
        },
        {
          "title": "Picture in picture",
          "notes": "Supported activities can display a small overlay while another app is active.",
          "code": "",
          "type": "added",
          "topics": [
            "Picture in picture"
          ]
        }
      ],
      "sources": [
        "https://developer.android.com/about/versions/oreo/android-8.0.html"
      ],
      "versionOrder": 25
    },
    {
      "versionOrder": 26,
      "lts": false,
      "changes": [
        {
          "code": "",
          "topics": [
            "Neural Networks API",
            "NNAPI",
            "on-device inference",
            "machine learning"
          ],
          "title": "Neural Networks API for on-device inference",
          "type": "added",
          "notes": "Android 8.1 introduced the Neural Networks API, a lower-level acceleration interface for on-device inference frameworks such as TensorFlow Lite. Actual acceleration depends on device hardware and drivers."
        },
        {
          "code": "",
          "topics": [
            "Android Go",
            "low RAM",
            "Autofill",
            "SharedMemory",
            "WallpaperColors"
          ],
          "title": "Android Go and Autofill improvements",
          "type": "changed",
          "notes": "Oreo Go edition improved memory use for low-RAM devices. Android 8.1 also expanded Autofill service options and added shared-memory and live-wallpaper color APIs."
        }
      ],
      "sources": [
        "https://developer.android.com/about/versions/oreo/android-8.1",
        "https://developer.android.com/reference/android/os/Build.VERSION_CODES"
      ],
      "date": "unknown",
      "version": "8.1",
      "releaseMonth": "2017-12"
    },
    {
      "version": "9",
      "date": "2018-08",
      "releaseMonth": "2018-08",
      "lts": false,
      "changes": [
        {
          "title": "Messaging notifications",
          "notes": "The Person API represents participants in conversation notifications.",
          "code": "",
          "type": "added",
          "topics": [
            "Messaging notifications"
          ]
        },
        {
          "title": "Display cutouts",
          "notes": "Apps can describe how content should be laid out around a display cutout.",
          "code": "",
          "type": "added",
          "topics": [
            "Display cutouts"
          ]
        }
      ],
      "sources": [
        "https://developer.android.com/about/versions/pie/android-9.0"
      ],
      "versionOrder": 27
    },
    {
      "date": "2019-09-03",
      "releaseMonth": "2019-09",
      "lts": false,
      "changes": [
        {
          "title": "Dark theme",
          "notes": "The system offers a dark theme that apps can support with DayNight themes.",
          "code": "",
          "type": "added",
          "topics": [
            "Dark theme"
          ]
        },
        {
          "title": "Gesture navigation",
          "notes": "Android adds a gesture navigation mode for system navigation.",
          "code": "",
          "type": "added",
          "topics": [
            "Gesture navigation"
          ]
        }
      ],
      "sources": [
        "https://developer.android.com/about/versions/10",
        "https://android-developers.googleblog.com/2019/09/welcoming-android-10.html"
      ],
      "version": "10",
      "versionOrder": 28
    },
    {
      "date": "2020-09-08",
      "releaseMonth": "2020-09",
      "lts": false,
      "changes": [
        {
          "title": "Conversation notifications",
          "notes": "Messaging notifications can appear in a dedicated conversation section.",
          "code": "",
          "type": "added",
          "topics": [
            "Conversation notifications"
          ]
        },
        {
          "title": "Bubbles",
          "notes": "Apps can present eligible conversations as floating bubbles.",
          "code": "",
          "type": "added",
          "topics": [
            "Bubbles"
          ]
        }
      ],
      "sources": [
        "https://developer.android.com/about/versions/11",
        "https://android-developers.googleblog.com/2020/09/android11-final-release.html"
      ],
      "version": "11",
      "versionOrder": 29
    },
    {
      "date": "2021-10-04",
      "releaseMonth": "2021-10",
      "lts": false,
      "changes": [
        {
          "title": "Material You",
          "notes": "System colors can adapt to the wallpaper through dynamic color.",
          "code": "",
          "type": "added",
          "topics": [
            "Material You"
          ]
        },
        {
          "title": "AppSearch",
          "notes": "The platform provides on-device indexing and search for structured data.",
          "code": "",
          "type": "added",
          "topics": [
            "AppSearch"
          ]
        }
      ],
      "sources": [
        "https://developer.android.com/about/versions/12",
        "https://android-developers.googleblog.com/2021/10/android-12-is-live-in-aosp.html"
      ],
      "version": "12",
      "versionOrder": 30
    },
    {
      "date": "2022-08-15",
      "releaseMonth": "2022-08",
      "lts": false,
      "changes": [
        {
          "title": "Photo picker",
          "notes": "A system picker lets users select media for an app.",
          "code": "",
          "type": "added",
          "topics": [
            "Photo picker"
          ]
        },
        {
          "title": "Per-app languages",
          "notes": "Apps can expose language preferences separate from the system language.",
          "code": "",
          "type": "added",
          "topics": [
            "Per-app languages"
          ]
        }
      ],
      "sources": [
        "https://developer.android.com/about/versions/13/features",
        "https://android-developers.googleblog.com/2022/08/android-13-is-in-aosp.html"
      ],
      "version": "13",
      "versionOrder": 31
    },
    {
      "date": "2023-10-04",
      "releaseMonth": "2023-10",
      "lts": false,
      "changes": [
        {
          "title": "Nonlinear font scaling",
          "notes": "Text scaling supports larger accessibility settings while preserving readability.",
          "code": "",
          "type": "added",
          "topics": [
            "Nonlinear font scaling"
          ]
        },
        {
          "title": "Regional preferences",
          "notes": "Applications can read user preferences for temperature units and other regional settings.",
          "code": "",
          "type": "added",
          "topics": [
            "Regional preferences"
          ]
        }
      ],
      "sources": [
        "https://developer.android.com/about/versions/14/features",
        "https://android-developers.googleblog.com/2023/10/android-14-is-live-in-aosp.html"
      ],
      "version": "14",
      "versionOrder": 32
    },
    {
      "date": "2024-09-03",
      "releaseMonth": "2024-09",
      "lts": false,
      "changes": [
        {
          "title": "Large screens",
          "notes": "Android improves multitasking and app presentation on tablets and foldables.",
          "code": "",
          "type": "added",
          "topics": [
            "Large screens"
          ]
        },
        {
          "title": "16 KB pages",
          "notes": "Supported devices can use 16 KB memory pages. Native libraries may need rebuilding.",
          "code": "",
          "type": "added",
          "topics": [
            "16 KB pages"
          ]
        }
      ],
      "sources": [
        "https://developer.android.com/about/versions/15/features",
        "https://android-developers.googleblog.com/2024/09/android-15-is-released-to-aosp.html"
      ],
      "version": "15",
      "versionOrder": 33
    },
    {
      "date": "2025-06-10",
      "releaseMonth": "2025-06",
      "lts": false,
      "changes": [
        {
          "title": "Progress notifications",
          "notes": "Live updates can surface ongoing activities in prominent system surfaces.",
          "code": "",
          "type": "added",
          "topics": [
            "Progress notifications"
          ]
        },
        {
          "title": "Adaptive layouts",
          "notes": "Large-screen behavior gives apps more opportunities to adapt to available window sizes.",
          "code": "",
          "type": "added",
          "topics": [
            "Adaptive layouts"
          ]
        }
      ],
      "sources": [
        "https://developer.android.com/about/versions/16/features",
        "https://android-developers.googleblog.com/2025/06/android-16-is-here.html"
      ],
      "version": "16",
      "versionOrder": 34
    }    ,{
      "date": "2026-06-16",
      "releaseMonth": "2026-06",
      "lts": false,
      "changes": [
        {
          "title": "Adaptive-first large-screen behavior",
          "notes": "Android 17 requires apps targeting API 37 to support resizable layouts on large-screen devices, moving tablets and foldables toward adaptive-first app behavior.",
          "code": "<activity android:name=\".MainActivity\" android:resizeableActivity=\"true\" />",
          "type": "changed",
          "topics": ["large screens", "adaptive layouts", "resizable activities", "API 37"]
        },
        {
          "title": "Cross-device Handoff",
          "notes": "Apps can expose activities for continuation on nearby devices through Handoff surfaces such as the launcher and taskbar.",
          "code": "",
          "type": "added",
          "topics": ["Handoff", "cross-device", "continuity"]
        },
        {
          "title": "New profiling and diagnostics APIs",
          "notes": "Android 17 adds ProfilingManager triggers and an on-device anomaly detection service to help identify resource-heavy behavior and compatibility regressions.",
          "code": "",
          "type": "added",
          "topics": ["ProfilingManager", "anomaly detection", "performance"]
        },
        {
          "title": "Privacy and media updates",
          "notes": "The release adds encrypted client hello support, a dedicated Assistant audio stream, and new camera and media capabilities. Check the feature reference for target-device and API details.",
          "code": "",
          "type": "added",
          "topics": ["ECH", "privacy", "Assistant audio", "camera", "media"]
        }
      ],
      "sources": [
        "https://developer.android.com/blog/posts/android-17-is-here",
        "https://developer.android.com/about/versions/17/features",
        "https://developer.android.com/about/versions/17/summary"
      ],
      "version": "17",
      "versionOrder": 35
    }
  ]
};