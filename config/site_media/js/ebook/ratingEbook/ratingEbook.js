
        
    $(document).ready(function(){
    	//welcome user hover
		$(".welcomeUser").hover(function(){
				$('#mainUser').show();
				
		  	},function(){
		  		$('#mainUser').hide();
		});
    	
    	
    	var username = $("input[id=username]").val();
    	var avgScore = parseFloat($('#avgScore').val().replace(",", "."));
    	var ebook_id = "#ebook" + $('#ebook_id_value').val();
    
    	
    	$( ".rating-user" ).each(function( index ) {
			var rating_user_item_score = parseFloat($(this).children("input").val().replace(",", ".")).toFixed(1);
			
		    $(this).children("span").raty({
	            half:  true,
	            start: rating_user_item_score,
	            readOnly: true
	        });

		});   	

    	loadRating(ebook_id, avgScore, false);
    	loadRating(fixed_score, avgScore, true);

    	avgScore = avgScore.toFixed(1);
    	$("#r_score").html(avgScore);
    	
    });
    
    function loadRating(ebook_id, avgScore, readOnly){
    	avgScore = avgScore.toFixed(1);
        $(ebook_id).raty({
            half:  true,
            start: avgScore,
            click: function(score, evt) {
                voteEbook(score);
            },
            readOnly: readOnly
        });
        $("#r_score").html(avgScore);
    }
  function voteEbook(score) {
  		var username = $("input[id=username]").val();
  		if(username == "") 
  		{
  			$('#rating-error').html('Vui lòng đăng nhập để đánh giá!!');
            $('#rating-error').show('fast');
  			
  			setTimeout("openLogin();", 1000); 
  			
  			var avgScore = parseFloat($('#avgScore').val().replace(",", "."));
            var ebook_id = $('#ebook_id_value').val();
            var id = "#ebook" + ebook_id;
		 	$(id).html("");
           	loadRating(id, avgScore, false);
            return;
        }
        
       $('#rating-error').hide();
  	   var ebook_id = $('#ebook_id_value').val();
       var data = {
			ebook_id: ebook_id,
			score: score
		};
		$.post("/rating_ebook/", data, function(){
			$("#score").load("/rating_ebook/?ajax=yes&ebook_id=" + ebook_id, null, function(){
				var avgScore = parseFloat($('#avgScore').val().replace(",", "."));
				var id = "#ebook" + ebook_id;
				
			 	$(id).html("");
	           	loadRating(id, avgScore, false);
	           	
	           	$("#fixed_score").html("");
	           	loadRating(fixed_score, avgScore, true);
	           	
	           	var ebook_rating_count = $("#ebook_rating_count").val();
	           	$("#rating_count").html(ebook_rating_count);
	           	
	           	$( "#rating-user-score-" + username).each(function( index ) {
					$(this).val(score);
				});
				
				//load rating user again
				$( "#rating-user-" + username ).each(function( index ) {
					$(this).html(""); 
				    $(this).raty({
			            half:  true,
			            start: score,
			            readOnly: true
			        });
		
				});  
				
	        }); 
	        	
		});
		
		
       
       
		$('#rating-success').html(score+'/5 Cảm ơn đã đánh giá!');
		$('#rating-success').show('fast');
		setTimeout("$('#rating-success').hide('slow');", 2500);  
 }
 
 
 
     