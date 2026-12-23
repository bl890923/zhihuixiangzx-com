(function () {
  var i = 0,
      p,
      formRoot_ = document.getElementsByTagName('fieldset'),
      addeFun_ = function (b, d, e) {
          return b.attachEvent ? b.attachEvent("on" + d, e) : b.addEventListener(d, e, !1);
      },
      clickFun = function (this_) {
          p = "";
          if (!validate(this_, "kidname", "请输入您孩子的姓名") ||
              !validate(this_, "name", "请输入您的姓名") ||
              !validate(this_, "mobile", "请输入您的手机号码") ||
              !validate(this_, "email", "请输入您的电子邮箱") ||
              !validate(this_, "age", "请输入您孩子的年龄") ||
              !validate(this_, "year", "请选择您孩子的出生年份") ||
              !validate(this_, "month", "请选择您孩子的出生月份") ||
              !validate(this_, "day", "请选择您孩子的出生日") ||
              !validate(this_, "course", "请选择您感兴趣的班") ||
              !validate(this_, "grade", "请选择您孩子的年级") ||
              !validate(this_, "province", "请选择省份") ||
              !validate(this_, "city", "请选择城市") ||
              !validate(this_, "district", "请选择区") ||
              !validate(this_, "site", "请选择教学点(学习中心、校区)") ||
              !validate(this_, "subject", "请选择您孩子的科目") ||
              !validate(this_, "country", "请选择国家") ||
              !validate(this_, "school", "请选择学校") ||
              !validate(this_, "camptime", "请选择开营时间") ||
              !validate(this_, "gender", "请选择性别") ||
              !validate(this_, "weixin", "请输入微信号") ||
              !validate(this_, "intro", "请输入intro") ||
              !validate(this_, "openid", "请输入openid") ||
              !validate(this_, "remark", "请留言") ||
              !validate(this_, "memo", "请输入微信号")) {
              return false;
          }

          //var url = "http://service.114study.com/enroll_guoji.ashx?cpname=" +
          var host = window.location.host.substr(window.location.host.indexOf('.'));
          if (host != ".114study.com" && host != ".360kuaixue.com" && host != ".114shengxue.com") {
              host = ".114study.com";
          }
          var url = window.location.protocol + "//service" + host + "/enroll_guoji.ashx?cpname=" +
              this_.querySelector("input[name='cpname']").value +
              p;

          url += "&sourceurl=" + window.location.href;
          url = encodeURI(url);
          var js_obj = document.createElement('script');
          js_obj.type = "text/javascript";
          js_obj.setAttribute('src', url);
          document.body.appendChild(js_obj);
      },
      validate = function (this_, field, msg) {
          var field_ = this_.querySelector('[name="' + field + '"]');

          if (field_) {
              var fieV = field_.value.replace(/\s/g, "");
              if (fieV === '') {
                  if (field_.hasAttribute('required')) {
                      alert(msg);
                      field_.focus();
                      return false;
                  } else {
                      return true;
                  }
              } else {
                  if (field == 'mobile') {
                      var t = /^1[0-9]{10}$/;
                      if (!t.test(field_.value)) {
                          alert("请输入您有效的手机号码");
                          return false;
                      }
                  }
                  p += "&" + field + "=" + field_.value;
                  return true;
              }
          } else {
              return true;
          }
      };
  for (; i < formRoot_.length; i++) {
      (function () {
          var this_ = formRoot_[i], btn = this_.querySelector('button[name="btnSubmit"]');
          if (!btn) return;
          addeFun_(btn, 'click', function () { clickFun(this_); });
      })();
  }
})();