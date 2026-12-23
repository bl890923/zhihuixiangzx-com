$(()=>{
    new Swiper('#swip1',{
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        speed:1000,
        autoplay: {
            delay: 2000,
            disableOnInteraction: false,
        },
    });
    new Swiper('#cloud-swi',{
        slidesPerView: 2,
        speed:1000,
        autoplay: {
            delay: 2000,
            disableOnInteraction: false,
        },
    });

    new Swiper('#sbanner',{
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        speed:1000,
        autoplay: {
            delay: 2000,
            disableOnInteraction: false,
        },
    });
    new Swiper('#environment',{
        slidesPerView: 2,
        speed:1000,
        autoplay: {
            delay: 2000,
            disableOnInteraction: false,
        },
    });
    
    
    const selectsChildren = $('.selects-school').children()

    const selectContainer = $('.select-container')
    selectsChildren.each((index,item)=>{
        $(item).on('click',function (){
            selectsChildren.each((index,item)=>{
                $(item).removeClass('active')
            })

            selectContainer.each((index,item)=>{
                $(item).removeClass('active')
            })
            const index = $(this).index()
            $(this).addClass('active')
             $(selectContainer[index]).addClass('active')
        })
    })
    
    
})
