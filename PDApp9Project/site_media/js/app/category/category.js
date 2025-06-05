
function getAppByCategory(categoryId){

	setActiveCategory(categoryId);
	var csrftoken =  $('input[name=csrfmiddlewaretoken]').val();
	$.ajax({
            url: '/get_apps_by_category/' + categoryId,
            type: 'POST',
            data: 'csrfmiddlewaretoken=' + csrftoken,
            success: function(data) {
	            $("#detail-main-content").html(data);
	            $('#tab-container').easytabs();
	            $(this).parent().addClass("active_category");
	            
	            loadRatingScore();
	    		hoverApp();
    			category_all_app_paging();
				category_new_app_paging();
				category_download_app_paging();
				category_hot_app_paging();
            }
        })
    return false;
}


function setActiveCategory(categoryId){
	
	$("#cate_list li").each(function(){
		$(this).removeClass("active_category");
	});
	
	$("#cate_list li#" + categoryId).addClass("active_category");

}