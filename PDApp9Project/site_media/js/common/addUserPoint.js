$(document).ready(function(){
        $("#addPointBoxClose").click(closeAddUserPointBox);
        console.log($('#cboxOverlay').length)
    });

function openAddUserPointBox() {
    $('#cboxAddUserPointOverlay').fadeIn('fast');
    $('#addPointBox').fadeIn('slow');
}


function closeAddUserPointBox(){
    $('#cboxAddUserPointOverlay').fadeOut('fast');
    $('#addPointBox').fadeOut('slow', reset);
}


function isEmailAddress(str) { 
	var pattern = /^([0-9a-zA-Z]([-\.\+\_\w]*[0-9a-zA-Z])*@([0-9a-zA-Z][-\w]*[0-9a-zA-Z]\.)+[a-zA-Z]{2,9})$/i; 
    return str.match(pattern);    

}
    

    function submitAddPoint() {
        $('#add-point-error').hide();
        $('#add-point-success').hide();
        var email = $('input[name=emailap]').val();
        var content = $('input[name=maso]').val();
        var captcha_1 = $('#addPointBox input[name=captcha_1]').val();
        var captcha_0 = $('#addPointBox input[name=captcha_0]').val();
        var csrftoken =  $('input[name=csrfmiddlewaretoken]').val();
        
        if(email == '' || content == '' || captcha_1 == '') {
            $('#add-point-error').html('Bạn hãy điền tất cả các trường!');
            $('#add-point-error').show('fast');
            return;
        }
        
        if(!isEmailAddress(email)){
        	$('#add-point-error').html('Địa chỉ thư điện tử không hợp lệ!');
            $('#add-point-error').show('fast');
            return;
        }
        $.ajax({
            url: '/send_email_to_add_point/',
            type: 'POST',
            data: 'email=' + email + '&content=' + content + '&captcha_0=' + captcha_0 + '&captcha_1=' + captcha_1 + '&csrfmiddlewaretoken=' + csrftoken,
            beforeSend:function(){
                $('#home-ap').hide();
                $('#home-ap-tmp').show();
            },
            success: function(data) {
                if(data == '-1') {
                    $('#add-point-error').html('Captcha không khớp');
                    $('#add-point-error').show('fast');
                    $('#home-ap-tmp').hide();
	                $('#home-ap').show();  
                    return;
                } else if(data == '0') {
                    $('#add-point-error').html('Không gửi thư điện tử được, hãy kiểm tra lại kết nối mạng!');
                    $('#add-point-error').show('fast');    
	                $('#home-ap-tmp').hide();
	                $('#home-ap').show();    
	                return;
                } else {
	                reset();
	                setTimeout($('#add-point-success').show('slow'), 3000);
	                setTimeout(function(){
	                    $('#add-point-error').hide();
	                    $('#add-point-success').hide();
	                },2000);
	                $('#home-ap').show();
	                $('#home-ap-tmp').hide();
                }
            }
        })
    }
    
    function reset(){
    	$('#add-point-error').hide();
        $('#add-point-success').hide();
        $('input[name=emailap]').val("");
        $('input[name=maso]').val("");
        $('#addPointBox input[name=captcha_1]').val("");
        $.getJSON( "/captcha/refresh/", function(data) {
							$('#addPointBox img[class=captcha]').attr('src', data["image_url"]);
							$('#addPointBox #id_captcha_0').val(data["key"]);
							$('#addPointBox #id_captcha_1').val('');
						});
    }
    
       function refreshCaptchaAP(){
    	$.getJSON( "/captcha/refresh/", function(data) {
							$('#addPointBox img[class=captcha]').attr('src', data["image_url"]);
							$('#addPointBox #id_captcha_0').val(data["key"]);
							$('#addPointBox #id_captcha_1').val('');
						});	
    }