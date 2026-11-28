var express = require('express');
var router = express.Router();
var https = require('https');

router.get('/', function(req, res, next) {
  https.get('https://dog.ceo/api/breeds/image/random', function(apiRes) {
    var data = '';
    apiRes.on('data', function(chunk) {
      data += chunk;
    });
    apiRes.on('end', function() {
      var json = JSON.parse(data);
      res.send(
        '<h1>Dog API 実行結果</h1>' +
        '<p>取得したJSONデータ: ' + data + '</p>' +
        '<img src="' + json.message + '" style="max-width:400px;">'
      );
    });
  }).on('error', function(err) {
    res.send('API取得エラー: ' + err.message);
  });
});

module.exports = router;