$(document).ready(function(){
        //$("#btnfeedback-common").colorbox({inline:true, width:"570px",href:"#feedbackbox",transition:"none"});
        $("#btnfeedback-common").click(openFeedbackBox);
        $("#cboxClose").click(closeFeedbackBox);
         //$("#home-fb").click(addFeedbackCommon);
    });

function openFeedbackBox() {
    $('#cboxFeedbackOverlay').fadeIn('fast');
    $('#feedbackbox').fadeIn('slow'); // hiệu ứng mượt hơn show('slow')
}

function closeFeedbackBox() {
    $('#feedbackbox').fadeOut('fast'); // sau khi ẩn xong thì gọi reset
    $('#addPointBox').fadeOut('slow', reset);
}



function isEmailAddress(str) { 
	var pattern = /^([0-9a-zA-Z]([-\.\+\_\w]*[0-9a-zA-Z])*@([0-9a-zA-Z][-\w]*[0-9a-zA-Z]\.)+[a-zA-Z]{2,9})$/i; 
    return str.match(pattern);    

}

function addFeedbackApp(app_id) {
  		var username = $("input[id=username]").val();
        if(username == "") {

            $('#feedback-error').html('Hãy đăng nhập để gửi thắc mắc - phản hồi!');
            $('#feedback-error').show('fast');
            setTimeout("openLogin();", 1000);        
            return;
        }
        
        var name = $('#id_name').val();
        var email = $('#id_email').val();
        var content = $('#id_content').val();
        var captcha_1 = $('#tab-feedback input[name=captcha_1]').val();
        var captcha_0 = $('#tab-feedback input[name=captcha_0]').val();
        var csrftoken =  $('#feedbackA input[name=csrfmiddlewaretoken]').val();
        
        
        //alert(captcha_1);
         if(email == '') {
            //alert("ngo ghe");
            $('#feedback-error').html('Hãy nhập địa chỉ thư điện tử!');
            $('#feedback-error').show('fast');
            return;
        }
        
        if(!isEmailAddress(email)){
        	$('#feedback-error').html('Địa chỉ thư điện tử không hợp lệ!');
            $('#feedback-error').show('fast');
            return;
        }
        
        if(content == '') {
            //alert("ngo ghe");
            $('#feedback-error').html('Hãy nhập nội dung!');
            $('#feedback-error').show('fast');
            return;
        }
        if(content.length > 320) {
            $('#feedback-error').html('Nội dung quá dài!');
            $('#feedback-error').show('fast');
            return;
        }
       
        
        $('#feedback-error').hide();
        $.ajax({
            url: "/feedback_app/add/",
            type: "POST",
            data: {
				app_id:app_id,
				name:name,
				email:email,
				content:content,
				captcha_0:captcha_0,
				captcha_1:captcha_1, 
				csrfmiddlewaretoken:csrftoken},
            beforeSend: function() {
                $('#btnFeedback').val('Đang gửi...');
            },
            success: function(response) {
               if(response == '-1') {
                    $('#feedback-error').html('Captcha không khớp!');
                    $('#feedback-error').show('fast');
                } else if(response == '0') {
                    $('#feedback-error').html('Không gửi thư điện tử được, hãy kiểm tra lại kết nối mạng!!');
                    $('#feedback-error').show('fast');        
                } else {
                
                	$.getJSON( "/captcha/refresh/", function(data) {
							$('#tab-feedback img[class=captcha]').attr('src', data["image_url"]);
							$('#tab-feedback #id_captcha_0').val(data["key"]);
							$('#tab-feedback #id_captcha_1').val('');
						});	
                          	
                	
					$('#feedback-success').html('Ý kiến của bạn đã được gửi tới người quản trị, AppStoreX sẽ sớm trả lời bạn. Cảm ơn!');
					$('#feedback-success').show('fast');
					
					$('#id_name').val('');
					$('#id_email').val('');
					$('#id_content').val('');
					$('#tab-feedback input[name=captcha_1]').val('');
					
					setTimeout("$('#feedback-success').hide('fast');", 2000);	
					}
				
                $('#btnFeedback').val('Gửi ý kiến');
            }
        });    
    }
    

    function submitFB() {
        $('#fb-error').hide();
        $('#fb-success').hide();
        var name = $('input[name=namefb]').val();
        var email = $('input[name=emailfb]').val();
        var content = $('#requiredfb').val();
        var captcha_1 = $('#feedbackbox input[name=captcha_1]').val();
        var captcha_0 = $('#feedbackbox input[name=captcha_0]').val();
        var csrftoken =  $('input[name=csrfmiddlewaretoken]').val();
        
        if(name == '' || email == '' || content == '' || captcha_1 == '') {
            $('#fb-error').html('Bạn hãy điền tất cả các trường!');
            $('#fb-error').show('fast');
            return;
        }
        
        if(!isEmailAddress(email)){
        	$('#fb-error').html('Địa chỉ thư điện tử không hợp lệ!');
            $('#fb-error').show('fast');
            return;
        }
        $.ajax({
            url: '/addFeedbackCommon/',
            type: 'POST',
            data: 'name=' + name + '&email=' + email + '&content=' + content + '&captcha_0=' + captcha_0 + '&captcha_1=' + captcha_1 + '&csrfmiddlewaretoken=' + csrftoken,
            beforeSend:function(){
                $('#home-fb').hide();
                $('#home-fb-tmp').show();
            },
            success: function(data) {
                if(data == '-1') {
                    $('#fb-error').html('Captcha không khớp');
                    $('#fb-error').show('fast');
                    $('#home-fb-tmp').hide();
	                $('#home-fb').show();  
                    return;
                } else if(data == '0') {
                    $('#fb-error').html('Không gửi thư điện tử được, hãy kiểm tra lại kết nối mạng!!!');
                    $('#fb-error').show('fast');    
	                $('#home-fb-tmp').hide();
	                $('#home-fb').show();    
	                return;
                } else {
	                reset();
	                $('#fb-success').show('fast');
	                setTimeout(function(){
	                    $('#fb-error').hide();
	                    $('#fb-success').hide();
	                },2000);
	                $('#home-fb').show();
	                $('#home-fb-tmp').hide();
                }
            }
        })
    }
    
    function reset(){
    	$('#fb-error').hide();
        $('#fb-success').hide();
        $('input[name=namefb]').val("");
        $('input[name=emailfb]').val("");
        $('#requiredfb').val("");
        $('#feedbackbox input[name=captcha_1]').val("");
        $.getJSON( "/captcha/refresh/", function(data) {
							$('#feedbackbox img[class=captcha]').attr('src', data["image_url"]);
							$('#feedbackbox #id_captcha_0').val(data["key"]);
							$('#feedbackbox #id_captcha_1').val('');
						});
    }