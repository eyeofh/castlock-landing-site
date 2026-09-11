#!/bin/bash
curl -X POST "https://api.indexnow.org/indexnow" \
     -H "Content-Type: application/json; charset=utf-8" \
     -d '{
           "host": "castlock.thoughtfold.app",
           "key": "94b3a1c5d6e74b8c9d0e1f2a3b4c5d6e",
           "keyLocation": "https://castlock.thoughtfold.app/94b3a1c5d6e74b8c9d0e1f2a3b4c5d6e.txt",
           "urlList": [
               "https://castlock.thoughtfold.app/"
           ]
         }'
echo "Pinged IndexNow for castlock.thoughtfold.app"
