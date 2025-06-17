  $(document).ready(function(){
		$(".welcomeUser").hover(function(){
				$('#mainUser').show();
				
		  	},function(){
		  		$('#mainUser').hide();
		});
    });


    
				   
	function openLogin() {
		var status = $('#mainLogin').css('display');
		if(status == 'none') $('#mainLogin').show();
		else $('#mainLogin').hide();
		window.scrollTo(0,0);
		$('input[name=login_username]').focus();
	}
	
	function openInforUser(){
		$(".welcomeUser").hover(function(){
				$('#mainUser').show();
				window.scrollTo(0,0);
		  	},function(){
		  		$('#mainUser').hide();
		});
	} 
	

										
	function login() {
		var username = $('input[name=login_username]').val();
		var password = $('input[name=login_password]').val();
		if(username == '' || password == '') {
			$('#login-error').text('Bạn hãy điền tất cả các trường');
			$('#login-error').show('fast');
			return false;
		}
		$('#login-error').hide('fast');
		
		var app_id = $("#app_id_value").val();
		var ebook_id = $("#ebook_id_value").val();
		var comic_id = $("#comic_id_value").val();
		
		$.ajax({
			url: '/login/',
			type: 'post',
			data: 'username=' + username + '&password=' + password + '&csrfmiddlewaretoken=' + $('input[name=csrfmiddlewaretoken]').val(),
			beforeSend: function() {
				$('#login-error').hide('fast');
			},
			success: function(data) {
				if(data == 'fail') {
					$('#login-error').text('Mật khẩu không đúng!');
					$('#login-error').show('fast');
				} else if(data == 'deactive') {
					alert('Tài khoản chưa được kích hoạt!');
				} else {
					$('#login-error').hide('fast');
					$('#login-success').show('fast');
					setTimeout(function(){
						$('#login-success').hide('fast');
						openLogin();
						$('.welcomeUser').html(data);
						$('#rating-error').hide('fast');
						$('#comment-error').hide('fast');
						$('#feedback-error').hide('fast');
						
					//load lai point-user neu dang o trang detail
					if(app_id != undefined || ebook_id != undefined || comic_id != undefined){
						$.ajax({
							url: '/get_user_point/',
							type: 'post',
							data: 'csrfmiddlewaretoken=' + $('input[name=csrfmiddlewaretoken]').val(),
							success: function(data) {
								$("#user-point").html(data);
							}
						});
					}
						
					},1250);
					
					//load lai like-user neu dang o trang detail
					if(app_id != undefined){
						$.ajax({
							url: '/get_user_like_app/',
							type: 'post',
							data: 'app_id=' + app_id + '&csrfmiddlewaretoken=' + $('input[name=csrfmiddlewaretoken]').val(),
							success: function(data) {
								$("#like-user").html(data);
							}
						});
					}
					
					if(ebook_id != undefined){
						$.ajax({
							url: '/get_user_like_ebook/',
							type: 'post',
							data: 'ebook_id=' + ebook_id + '&csrfmiddlewaretoken=' + $('input[name=csrfmiddlewaretoken]').val(),
							success: function(data) {
								$("#like-user").html(data);
							}
						});
					}
					
					if(comic_id != undefined){
						$.ajax({
							url: '/get_user_like_comic/',
							type: 'post',
							data: 'comic_id=' + comic_id + '&csrfmiddlewaretoken=' + $('input[name=csrfmiddlewaretoken]').val(),
							success: function(data) {
								$("#like-user").html(data);
							}
						});
					}
					
					//load lai menu
					$.ajax({
						url: '/get_menu/',
						type: 'get',
						success: function(data) {
							$("#nav").html(data);
						}
					});
				}
			
				return false;
			}
		});
		return false;
	}
	   
	// function logout() {
	// 	$.ajax({
	// 		url: '/logout/',
	// 		success: function(data) {
	// 			$('.welcomeUser').html(data);
	// 			$("#like-user").html("");
				
	// 			//load lai menu
	// 				$.ajax({
	// 					url: '/get_menu/',
	// 					type: 'post',
	// 					data: 'csrfmiddlewaretoken=' + $('input[name=csrfmiddlewaretoken]').val(),
	// 					success: function(data) {
	// 						$("#nav").html(data);
	// 					}
	// 				});
					
	// 			//load lai point-user neu dang o trang detail
	// 				$.ajax({
	// 					url: '/get_user_point/',
	// 					type: 'post',
	// 					data: 'csrfmiddlewaretoken=' + $('input[name=csrfmiddlewaretoken]').val(),
	// 					success: function(data) {
	// 						$("#user-point").html(data);
	// 					}
	// 				});
	// 		}
	// 	});
	// }
function logout() {
    console.log("Logging out...");
    $.ajax({
        url: '/logout/',
        success: function(data) {
            console.log("Logged out successfully");
            $('.welcomeUser').html(data);
            $("#like-user").html("");

            // menu
            $.ajax({
                url: '/get_menu/',
                type: 'get',
                cache: false,
                success: function(data) {
                    console.log("Menu updated");
                    $("#nav").html(data);
                }
            });

            // point
            $.ajax({
                url: '/get_user_point/',
                type: 'get',
                cache: false,
                success: function(data) {
                    console.log("User point updated");
                    $("#user-point").html(data);
                }
            });

            const loginRequiredPaths = [
                '/get_rating_store_by_user/',
                '/get_favorite_store_by_user/',
                '/account/',
                '/submit/',
            ];
			console.log(window.location.pathname);
            if (loginRequiredPaths.includes(window.location.pathname)) {

                console.log("Current path requires login, showing notification...");

                // const messageHtml = `
                //     <div style="padding: 20px; font-size: 18px; border: 1px solid #2196F3; background-color: #E3F2FD; color: #0D47A1;">
                //         Vui lòng đăng nhập lại để tiếp tục hoặc 
                //         <a href="/apps/?m_id=m-apps" style="color: #0D47A1; text-decoration: underline; font-weight: bold;">quay về trang app</a>.
                //     </div>
                // `;
                // $('#content').html(messageHtml);
				try {
					$.ajax({
						url: '/get_logout_after_message/',
						type: 'get',
						success: function(data) {
							$('#content').html(data);
							console.error("Call get_logout_after_message");
						},
						error: function(xhr, status, error) {
							console.error("Failed to load login message", error);
						}
					});
				} catch (err) {
					console.error("Exception in AJAX call:", err);
				}

            } else {
                console.log("Current path does not require login, no update to #content.");
            }
        },
        error: function(xhr, status, error) {
            console.error("Logout failed", error);
        }
    });
}




	
	
	

			