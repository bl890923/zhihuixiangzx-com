(function () {
    var e = document.referrer;
    function f() {
        this.tags = {};
        this.clicks = [];
        this.getSt();
    }
    f.prototype = {
        sekey: ["baidu", "baidu", "google", "google", "360soso", "360soso", "sogou", "soso", "youdao", "bing","sm"],
        sengin: ["baidu.com", "baidu.com", "google.com", "google.cn", "so.com", "so.com", "sogou.com", "soso.com", "youdao.com", "bing.com","m.sm.cn"],
        sword: ["word", "wd", "q", "q", "q", "kw", "query", "w", "q", "q"],

        getValue: function (m, n) {
            var l = new RegExp("(^|&|\\?)" + m + "=([^&]*)(&|\x24|#)");
            var k = n.match(l);
            return k ? k[2] : "";
        },

        getSt: function () {
            var k = e;
            var t = this.sekey;
            var w = this.sengin;
            var u = this.sword;
            for (var o = 0; o < w.length; o++) {
                if ((k.indexOf(w[o]) > -1) && (this.getValue(u[o], k))) {
                    this.tags.sw = this.getValue(u[o], k);
                    this.tags.st = t[o];
                    return;
                }
            }
            return this.tags;
        }
    };

    function getCookie(name) {
        var strCookie = document.cookie;
        var arrCookie = strCookie.split("; ");
        for (var i = 0; i < arrCookie.length; i++) {
            var arr = arrCookie[i].split("=");
            if (arr[0] == name) return arr[1];
        }
        return "";
    }

    if (getCookie("ST") != "1" && e != "") {
        var b = new f();
        if (b.tags.st != undefined) {
            var d = new Date;
            d.setTime(d.getTime() + 2592000000);
            document.cookie = "SE=" + b.tags.st + ";domain=.114study.com;path=/;expires=" + d.toGMTString();
            document.cookie = "SWD=" + b.tags.sw + ";domain=.114study.com;path=/;expires=" + d.toGMTString();
            document.cookie = "SR=" + e + ";domain=.114study.com;path=/;expires=" + d.toGMTString();
        }
    }
})();