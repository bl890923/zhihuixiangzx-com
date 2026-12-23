$(() => {
    /*获取ul*/
    const ul = $('.main-school-sheng .list-wrapper')
    const ulChildren = ul.children()


    ulChildren.each(function (index,item) {
        $(item).click(function () {
            ulChildren.each(function (index,item) {
               $(item).removeClass('active')
            })
            $(this).addClass('active')
        })
    })


    /*获取ul*/
    const cityul = $('.main-school-city .list-wrapper')

    const cityulChildren =cityul.children()

    cityulChildren.each(function (index,item) {
        $(item).click(function () {
            cityulChildren.each(function (index,item) {
                $(item).removeClass('active')
            })
            $(this).addClass('active')
        })
    })

    /*获取ul*/
    const ageul = $('.main-school-age .list-wrapper')

    const ageulChildren = ageul.children()

    ageulChildren.each(function (index,item) {
        $(item).click(function () {
            ageulChildren.each(function (index,item) {
                $(item).removeClass('active')
            })
            $(this).addClass('active')
        })
    })
})
