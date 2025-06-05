function addComment(app_id) {
  		var username = $("input[id=username]").val();
        if(username == "") {
            $('#comment-error').html('Vui lòng đăng nhập để bình luận!');
            $('#comment-error').show('fast');
            setTimeout("openLogin();", 1000);        
            return;
        }
        
        var comment = $('#txtareaComment').val();
        var captcha_1 = $('#tab-comment input[name=captcha_1]').val();
        var captcha_0 = $('#tab-comment input[name=captcha_0]').val();
        var csrftoken =  $('input[name=csrfmiddlewaretoken]').val();
        
        if(comment == '') {
            $('#comment-error').html('Hãy nhập nội dung bình luận!');
            $('#comment-error').show('fast');
            return;
        }
        if(comment.length > 320) {
            $('#comment-error').html('Bình luận của bạn quá dài!');
            $('#comment-error').show('fast');
            return;
        }
        $('#comment-error').hide();
        $.ajax({
            url: "/comments_app/add/",
            type: "POST",
            data: {app_id:app_id,comment:comment,captcha_0:captcha_0,captcha_1:captcha_1, csrfmiddlewaretoken:csrftoken},
            beforeSend: function() {
                $('#submit-button').val('Đang gửi...');
            },
            success: function(response) {
                if(response == 0) {
                    $('#comment-error').html('Gửi bình luận thất bại!');
                    $('#comment-error').show('fast');
                } else if(response == '-1') {
                    $('#comment-error').html('Captcha không khớp!');
                    $('#comment-error').show('fast');
                } else if(response == "-2") {
                    $('#comment-error').html('Nhập lại nội dung bình luận!');
                    $('#comment-error').show('fast');
                    setTimeout("openLogin();", 1000);        
                } else {
                
                	$.getJSON( "/captcha/refresh/", function(data) {
							//image_url = image_url.replace('/0', '/' + data["key"]);
							$('#tab-comment img[class=captcha]').attr('src', data["image_url"]);
							$('#tab-comment #id_captcha_0').val(data["key"]);
							$('#tab-comment #id_captcha_1').val('');
						});	
                
                	$("#comment-list").html(response);
                	
                	load_rating_user();
                	
					$('#comment-success').html('Cảm ơn đã bình luận!');
					$('#comment-success').show('fast');
					$('#txtareaComment').val('');
					$('#tab-comment input[name=captcha_1]').val('');
					setTimeout("$('#comment-success').hide('fast');", 2000);	
					}
				
                	$('#submit-button').val('Gửi bình luận');
                	
                	
                	//load lai su kien cua cac nut phan trang
					
					$( "#tab-comment .num-page-link a" ).each(function( index ) {
						$(this).click(comment_app_page_link_click);
					});
					
					$("#tab-comment .cm-page-1").addClass("selected");
            }
        });    
    }
    
    function refreshCaptcha(){
    	$.getJSON( "/captcha/refresh/", function(data) {
							//image_url = image_url.replace('/0', '/' + data["key"]);
							$('#tab-comment img[class=captcha]').attr('src', data["image_url"]);
							$('#tab-comment #id_captcha_0').val(data["key"]);
							$('#tab-comment #id_captcha_1').val('');
						});	
    }
    
    
   $(document).ready(function(){
		comment_app_paging();
	});
	
function comment_app_paging(){
	$( ".num-page-link a" ).each(function( index ) {
		$(this).click(comment_app_page_link_click);
	});
	$(".cm-page-1").addClass("selected");
 }  
  function comment_app_page_link_click(){
		var page = $(this).html();
		var link = $(this).attr("href");
		var app_id = $('#app_id_value').val();
		
		var comment_list = $("#comment-list");
		comment_list.load("/detail_app/" + link + "&ajax=yes" , null, function(){	
			load_rating_user();	
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=comment-last]").val();
			 
			 if(page == "Trang đầu"){
			 	page = "1";
			 }else if(page=="Trang cuối"){
			 	page =  $trangCuoi;
			 }else if(page == "&gt;&gt;" || page == "&lt;&lt;"){
			 	page = link.substr(link.indexOf('page') + 5);
			 }
			 
			 $giua = parseInt(page);
			 $dau = $giua - $bien;
			 $cuoi = $giua + $bien;

			 if($dau < 1){
			 	$cuoi = $cuoi + 1 - $dau;
			 	$dau = 1;
			 }
			 if($cuoi > $trangCuoi){
			 	$dau =  $trangCuoi - $cuoi + $dau;
			 	$cuoi = $trangCuoi;
			 }
			 
			  if($dau < 1){
			 	$dau = 1;
			 }
			 
			 if($cuoi > $trangCuoi){
			 	$cuoi = $trangCuoi;
			 }
			 
			 
			 if($giua >= $soTrangHienThi){
			 	$('.comment-previous').before('<a class="cm-page-1" href="?app_id=' +  app_id + '&page=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.comment-last').remove();
			 }
			 
			 $('.comment-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.comment-change-paging').append('<a class="cm-page-'+ $i +'" href="?app_id=' +  app_id + '&page='+ $i +'">' + $i + '</a>');
			 }
			 
			
			//load lai su kien phan trang
			$( ".num-page-link a" ).each(function( index ) {
				$(this).click(comment_app_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".cm-page-"+page).addClass("selected");
		});
		return false;
		
	}
	
	function load_rating_user(){

        $( ".rating-user" ).each(function( index ) {
			var rating_user_item_score = parseFloat($(this).children("input").val().replace(",", ".")).toFixed(1);
			
			$(this).children("span").html("");
		    $(this).children("span").raty({
	            half:  true,
	            start: rating_user_item_score,
	            readOnly: true
	        });

		});
	}
	