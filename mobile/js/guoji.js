$(()=>{
    const selectChilren = $('.inner-nav').children()|| $('.main-select').children();
    selectChilren.each((index,item) => {
            $(item).on('click',() => {
                selectChilren.each((index,item) => {
                    $(item).removeClass('active')
                })
                $(item).addClass('active')
            })
    })
    
})
