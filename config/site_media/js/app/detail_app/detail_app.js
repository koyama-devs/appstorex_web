function openLinkDowload(linkDowload, appId){

	var username = $("input[id=username]").val();
  		if(username == "") 
  		{
  			$('#rating-error').html('Hãy đăng nhập để thấy link tải!');
            $('#rating-error').show('fast');
  			
  			setTimeout("openLogin();", 1000); 
            return;
        }
        
       $('#rating-error').hide();
       
       var csrftoken =  $('input[name=csrfmiddlewaretoken]').val();

       $.ajax({
		    url: '/check_to_download_app/' + appId,
		    type: 'POST',
		    async: false, 
		    data: 'csrfmiddlewaretoken=' + csrftoken,
		    success: function(response){
		    	if(response == '-1') {
                    $('#rating-error').html('Số điểm của bạn không đủ để tải ứng dụng này. Hãy nạp thêm điểm!');
                    $('#rating-error').show('fast');
                    setTimeout("$('#rating-error').hide('slow');", 3000); 
                }
                else{
                	 $.ajax({
					    url: '/increase_download_count_app/' + appId,
					    type: 'POST', 
					    data: 'csrfmiddlewaretoken=' + csrftoken
					});
					
					//update userpoint or free download times
					if(response != 0){
						if(response.substring(0,1) == "p")
						{
							$("#point-value").html(response.substring(1));
						}else{
							$("#free-value").html(response.substring(1));
						}
					}
					
					window.open(linkDowload); 
                }
		    }
		});
}

$(document).ready(function(){
	$(".snippet-app-info .rating-score").each(function(){
		var app_id = ".snippet-app-info #app" + $(this).find(".app_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(app_id, avgScore, true);
	});
	$(".full-app-info .rating-score").each(function(){
		var app_id = ".full-app-info #app" + $(this).find(".app_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(app_id, avgScore, true);
	});
});

update_like_count_app

function click_like(appId){
	$("#like-btn").css("display","none");
	$("#undo-like-btn").css("display","block");
	
	var csrftoken =  $('input[name=csrfmiddlewaretoken]').val();
	$.ajax({
	    url: '/update_like_count_app/' + appId + '/',
	    type: 'POST', 
	    data: {csrfmiddlewaretoken:csrftoken, like:"1"}
	});
}
function click_undo_like(appId){
	$("#like-btn").css("display","block");
	$("#undo-like-btn").css("display","none");
	
	var csrftoken =  $('input[name=csrfmiddlewaretoken]').val();
	$.ajax({
	    url: '/update_like_count_app/' + appId + '/',
	    type: 'POST', 
	    data: {csrfmiddlewaretoken:csrftoken, like:"0"}
	});
}