    
function openLinkDowload(linkDowload, ebookId){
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
		    url: '/check_to_download_ebook/' + ebookId,
		    type: 'POST',
		    async: false, 
		    data: 'csrfmiddlewaretoken=' + csrftoken,
		    success: function(response){
		    	if(response == '-1') {
                    $('#rating-error').html('Số điểm của bạn không đủ để tải sách này. Hãy nạp thêm điểm!');
                    $('#rating-error').show('fast');
                     setTimeout("$('#rating-error').hide('slow');", 3000); 
                }
                else{
                	 $.ajax({
					    url: '/increase_download_count_ebook/' + ebookId,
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
	$(".snippet-ebook-info .rating-score").each(function(){
		var ebook_id = ".snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
		var avgScore_ = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(ebook_id, avgScore_, true);
	});
	$(".full-ebook-info .rating-score").each(function(){
		var ebook_id = ".full-ebook-info #ebook" + $(this).find(".ebook_id").val();
		var avgScore_ = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(ebook_id, avgScore_, true);
	});
});

function click_like(ebookId){
	$("#like-btn").css("display","none");
	$("#undo-like-btn").css("display","block");
	
	var csrftoken =  $('input[name=csrfmiddlewaretoken]').val();
	$.ajax({
	    url: '/update_like_count_ebook/' + ebookId + '/',
	    type: 'POST', 
	    data: {csrfmiddlewaretoken:csrftoken, like:"1"}
	});
}
function click_undo_like(ebookId){
	$("#like-btn").css("display","block");
	$("#undo-like-btn").css("display","none");
	
	var csrftoken =  $('input[name=csrfmiddlewaretoken]').val();
	$.ajax({
	    url: '/update_like_count_ebook/' + ebookId + '/',
	    type: 'POST', 
	    data: {csrfmiddlewaretoken:csrftoken, like:"0"}
	});
}