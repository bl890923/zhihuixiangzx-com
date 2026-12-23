$(()=>{

    /* 设置设计稿宽度 */
    const design = 750;

    /* rem 函数 */
    const rem = ()=>{
        /* 获取当前屏幕宽度 */
        const clientWidth = $(document.documentElement).width()
        let rem = parseInt(clientWidth / design * 100) > 50 ? 50 : parseInt(clientWidth / design * 100)
        
        /* 设置rem大小 */
        $('html').css('font-size',rem+'px')
    }
    rem()

    /* 监听窗口大小改变 */
    $(window).on('resize',rem)


    /* 主导航菜单显示隐藏 */
    $(".head .head-top .navIcon img").click(function(){
        if($(".head .head-top .navIcon ul").css("display")=="none"){
            $(".head .head-top .navIcon ul").fadeIn();
        }else{
            $(".head .head-top .navIcon ul").fadeOut();
        }
    });

    /* 内页栏目导航显示隐藏 */
    $(".main .main-head-top img").click(function(){
        if($(".main .categories").css("display")=="none"){
            $(".main .categories").show();
        }else{
            $(".main .categories").hide();
        }
    });
    
})