$(() => {
    /*点击按钮关闭吸顶*/
    const off = $('.off')

    /*获取吸顶栏*/
    const ceiling = $('.ceiling')

    /*获取head栏*/
    const head = $('.global-head')
    $(document).ready(()=>{
        setTimeout(()=>{
            ceiling.slideDown(1000);
        },1500)
    })
    off.on('click', () => {
        ceiling.slideUp(1000)

        head.css({
            marginTop: 0
        })
    })


    const headChildren = $('.global-head .select').children()
    // const mkChilren = $('.banner .mk').children()

    // headChildren.each((index,item)=>{
    //     $(item).on('mouseenter',function (){
    //         headChildren.each((index,item)=>{
    //             $(item).removeClass('active')
    //         })

    //         mkChilren.each((index,item)=>{
    //             $(item).removeClass('active')
    //         })
            
    //         $(item).addClass('active')
            
    //         $(mkChilren[index]).addClass('active')
            
    //     })
    // })

    // mkChilren.each((index,item)=>{
    //     $(item).on('mouseleave',function (){
    //         $(this).removeClass('active')
    //     })
    // })
    

    /*banner swiper*/
    new Swiper('#swi1', {
        pagination: {
            el: '.swiper-pagination',
            clickable :true
        },
        speed: 1000,
        autoplay: {
            delay: 2500,
            disableOnInteraction: true,
        },
  
    });

    /*择校干货*/
    new Swiper('#zexiao', {
        slidesPerView: 1,
        pagination: {
            el: '.swiper-pagination',
        },
        speed: 1000,
        autoplay: {
            delay: 2000,
            disableOnInteraction: true,
        },
  
    });


    /*多列*/
    new Swiper('#swi', {
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        slidesPerView: 3,
        slidesPerColumn: 2,
        observer: true,//修改swiper自己或子元素时，自动初始化swiper
        observeParents: true//修改swiper的父元素时，自动初始化swiper
    });


    new Swiper('#swi000', {
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

    });

    /*注册事件*/
    const RuUl = $('.ru-ul').children()

    /*ru-body*/
    const Rubody = $('.ru-body').children()

    RuUl.each((index, item) => {

        $(item).on('mouseenter', function () {
            let index = $(this).index()
            RuUl.each((index, item) => {
                $(item).removeClass('active')
            })
           
            $(this).addClass('active')
            Rubody.each((index, item) => {
                $(item).removeClass('active')
            })
            $(Rubody[index]).addClass('active')
            new Swiper('#swi00'+index, {
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                }
            });
        })


    })
    
    // const AboutSelectChildren = $('.about .select').children()
    // const AboutRightChildren = $('.about .right').children()

    // AboutSelectChildren.each((index,item)=>{
    //     $(item).on('mouseenter',function (){

    //         AboutSelectChildren.each((index,item)=>{
    //             $(item).removeClass('active')
    //         })

    //         $(AboutSelectChildren[index]).addClass('active')
            
    //         AboutRightChildren.each((index,item)=>{
    //             $(item).removeClass('active')
    //         })
    //         $(AboutRightChildren[index]).addClass('active')
    //     })
    // })
    
})
