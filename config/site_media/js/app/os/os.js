 $(document).ready(function(){
 		window.history.pushState("", "", "/apps/?m_id=m-apps");
 		setActiveOSByOSName();
		$(".subStore li").hover(function(){
		
				var imgHover = $(this).find("img.imgHover");	
				var imgBlock = $(this).find("img.imgBlock");
				
				imgBlock.css("display", "block");
					
		  	},function(){
		  		var imgHover = $(this).find("img.imgHover");	
				var imgBlock = $(this).find("img.imgBlock");
				
				imgBlock.css("display", "none");
		});
		
		$(".subStore li").each(function(){
			$(this).click(getAppsByOS);
		});
    });
    
   function getAppsByOS(){

	$(".subStore li").each(function(){
		$(this).removeClass("selected");
	});
	
	$(this).addClass("selected");
	
	var osName = $(".selected").find("span").html();

	var csrftoken =  $('input[name=csrfmiddlewaretoken]').val();
	$.ajax({
            url: '/get_apps_by_os/' + osName,
            type: 'POST',
            data: 'csrfmiddlewaretoken=' + csrftoken,
            success: function(data) {
	            $("#detail-main-content").html(data);
	            $('#tab-container').easytabs();
	            $(this).addClass("selected");
	            
	           loadRatingScore();
	    	   hoverApp();
	    	   all_app_paging();
            }
        })
      
    
    $.ajax({
            url: '/get_categories_by_os/' + osName,
            type: 'POST',
            data: 'csrfmiddlewaretoken=' + csrftoken,
            success: function(data) {
	            $("#category-app").html(data);
            }
        })    
        
    return false;
}
    
    
   function setActiveOS(){
	
		$(".subStore li").each(function(){
			$(this).removeClass("selected");
		});
		
		$(this).addClass("selected");

	}
	
	function setActiveOSByOSName(){
		var osName = $("#osName").val();
		$("#"+ osName).addClass("selected");
	}