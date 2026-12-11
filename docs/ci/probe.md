# Probe · runner capabilities


<!-- facts:start -->

```json
    {
     "generated": "2026-12-11T15:13:11Z",
     "runner": "GitHub Actions 1000020228",
     "cpus": 4,
     "disk_free_gb": 90.9,
     "python": "3.12.16",
     "ffmpeg": {
      "ok": false
     },
     "hosts": {
      "speech.platform.bing.com": {
       "ok": true,
       "ms": 14
      },
      "api.msedgeservices.com": {
       "ok": true,
       "ms": 45
      },
      "translate.google.com": {
       "ok": true,
       "ms": 8
      },
      "pypi.org": {
       "ok": true,
       "ms": 6
      },
      "github.com": {
       "ok": true,
       "ms": 4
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
       "ms": 98,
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
      "seconds": 0.82
     }
    }
```

<!-- facts:end -->
