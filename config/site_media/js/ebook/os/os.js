 $(document).ready(function(){
 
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
			$(this).click(setActiveOS);
		});
    });
    
    
   function setActiveOS(){
	
	$(".subStore li").each(function(){
		$(this).removeClass("selected");
	});
	
	$(this).addClass("selected");
	
}