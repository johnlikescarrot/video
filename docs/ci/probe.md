# Probe · runner capabilities


<!-- facts:start -->

```json
    {
     "generated": "2026-12-11T15:15:07Z",
     "runner": "GitHub Actions 1000020230",
     "cpus": 4,
     "disk_free_gb": 94.3,
     "python": "3.12.16",
     "ffmpeg": {
      "ok": false
     },
     "hosts": {
      "speech.platform.bing.com": {
       "ok": true,
       "ms": 5
      },
      "api.msedgeservices.com": {
       "ok": true,
       "ms": 20
      },
      "translate.google.com": {
       "ok": true,
       "ms": 4
      },
      "pypi.org": {
       "ok": true,
       "ms": 2
      },
      "github.com": {
       "ok": true,
       "ms": 3
      }
     },
     "tls": {
      "speech.platform.bing.com": {
       "ok": true,
       "cn": [
        [
         [
          "countryName",
          "US"
         ]
        ],
        [
         [
          "stateOrProvinceName",
          "WA"
         ]
        ],
        [
         [
          "localityName",
          "Redmond"
         ]
        ],
        [
         [
          "organizationName",
          "Microsoft Corporation"
         ]
        ],
        [
         [
          "commonName",
          "www.bing.com"
         ]
        ]
       ]
      },
      "translate.google.com": {
       "ok": true,
       "cn": [
        [
         [
          "commonName",
          "*.google.com"
         ]
        ]
       ]
      }
     },
     "http": {
      "https://translate.google.com/": {
       "ok": true,
       "status": 200,
       "ms": 69,
       "head": "<!doctype html><html lang=\"en-US\" dir=\"ltr\"><head><base href"
      },
      "https://api.msedgeservices.com/tts/cognitiveservices/voices/list": {
       "ok": false,
       "error": "HTTPError: HTTP Error 403: Forbidden"
      }
     },
     "edge_tts": {
      "ok": true,
      "voices": [
       "vi-VN-HoaiMyNeural",
       "vi-VN-NamMinhNeural"
      ],
      "bytes": 54144,
      "words": 0,
      "seconds": 0.54
     },
     "browser": {
      "ok": true,
      "bin": "/usr/bin/chromium-browser",
      "version": "Chromium 158.0.8127.0"
     },
     "fonts": {
      "count": 23,
      "dejavu": true,
      "noto": true
     }
    }
```

<!-- facts:end -->
