        var win = window.location.href;
        // 地区+学习名
        var arrU = win.split('/')
        var winurl = '/' + arrU[3] + '/' + arrU[4] + '/';   //  /chengdu/sdzx/   /xian/sdzx/
        // 地区  例如 /chengdu/
        var long = winurl.length;  //14
        // 修改后缀
        var newurl = "&" +winurl  + long;       //   &/xian/sdzx/&14
        var longtext = win.substring(win.length - 2 ,win.length);
        
        
        $('.month a').each(function(){
          var aUrl = $(this).attr('href')   //   /e/action/ListInfo.php?classid=54&ph=1&month=一月
          var newAurl = aUrl + newurl   //   /e/action/ListInfo.php?classid=54&ph=1&month=一月&/xian/sdzx/&14
          $(this).attr('href',newAurl)
          if(win.length > 50){
            var lastdata = '/' + arrU[6] + '/' + arrU[7] + '/' + arrU[8];
            var newlast =aUrl+"&" + lastdata;
            $(this).attr('href',newlast);
          }
        })
        if(win.length > 50){
          var last = '/' + arrU[6] + '/' + arrU[7] + '/';
          $('[href="./../color.css"]').attr('href',last+'color.css');
          $('.headersss .headersss-center .left-logo img').eq(0).attr('src',last+'logo.png')

          var $navs = $('.headersss-bottom .select li a');
          $navs.each(function(index,ele){
            if(index == 8 || index == 9){
              return;
            }
            var u = $navs.eq(index).attr('href').split('/')[3];
            var lastUrl = '/' + arrU[6] + '/' + arrU[7] + '/';
            $(this).attr('href',lastUrl+u)
          })
        }else{
          $('[href="./../color.css"]').attr('href',winurl+'color.css')
        }
        
        