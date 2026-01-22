$(document).ready(function() {
    window.showToast = function() {
        alert("تنبيه: أنت الآن تحاول الهروب من حقيقة لا مفر منها.. ستبقى وحيداً.");
    };

    $('#ajaxBtn').click(function() {
        $.ajax({
            url: 'https://jsonplaceholder.typicode.com/posts/1',
            success: function() {
                alert("رسالة Ajax المبهجة: الجميع يرحلون، تعلم كيف تمشي وحيداً وسط هذا الصمت.");
            }
        });
    });
});
