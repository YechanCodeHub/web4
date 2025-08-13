$(".m_menu").hide();
/*toggle 메서드*/
/*
1. slideToggle(시간) --> slideUp/slideDown 교차로 수행됨
2. fadeToggle(시간) --> fadeIn/fadeOut 교차로 수행됨
3. toggle() -->show/hide 교차로 수행됨
4. toogleClass("클래스명") -->addClass()/removeclass 교차로 수행됨
*/
$(".m_btn").click(function(){
    $(".m_menu").slideToggle();
})