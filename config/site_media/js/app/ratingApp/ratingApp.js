
        
    $(document).ready(function(){
    	//welcome user hover
		$(".welcomeUser").hover(function(){
				$('#mainUser').show();
				
		  	},function(){
		  		$('#mainUser').hide();
		});
    	
    	
    	var username = $("input[id=username]").val();
    	var avgScore = parseFloat($('#avgScore').val().replace(",", "."));
    	var app_id = "#app" + $('#app_id_value').val();
    
    	
    	$( ".rating-user" ).each(function( index ) {
			var rating_user_item_score = parseFloat($(this).children("input").val().replace(",", ".")).toFixed(1);
			
		    $(this).children("span").raty({
	            half:  true,
	            start: rating_user_item_score,
	            readOnly: true
	        });

		});   	

    	loadRating(app_id, avgScore, false);
    	loadRating(fixed_score, avgScore, true);

    	avgScore = avgScore.toFixed(1);
    	$("#r_score").html(avgScore);
    });
    
    function loadRating(app_id, avgScore, readOnly){
    	avgScore = avgScore.toFixed(1);
        $(app_id).raty({
            half:  true,
            start: avgScore,
            click: function(score, evt) {
                voteApp1(score);
            },
            readOnly: readOnly
        });
        $("#r_score").html(avgScore);
    }
  function voteApp1(score) {
  		var username = $("input[id=username]").val();
  		if(username == "") 
  		{
  			$('#rating-error').html('Vui lòng đăng nhập để đánh giá!');
            $('#rating-error').show('fast');
  			
  			setTimeout("openLogin();", 1000); 
  			
  			var avgScore = parseFloat($('#avgScore').val().replace(",", "."));
            var app_id = $('#app_id_value').val();
            var id = "#app" + app_id;
		 	$(id).html("");
           	loadRating(id, avgScore, false);
            return;
        }
        
       $('#rating-error').hide();
  	   var app_id = $('#app_id_value').val();
       var data = {
			app_id: app_id,
			score: score
		};
		$.post("/rating_app/", data, function(){
			$("#score").load("/rating_app/?ajax=yes&app_id=" + app_id, null, function(){
				var avgScore = parseFloat($('#avgScore').val().replace(",", "."));
				var id = "#app" + app_id;
				
			 	$(id).html("");
	           	loadRating(id, avgScore, false);
	           	
	           	$("#fixed_score").html("");
	           	loadRating(fixed_score, avgScore, true);
	           	
	           	var app_rating_count = $("#app_rating_count").val();
	           	$("#rating_count").html(app_rating_count);
	           	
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
 
 
 
     