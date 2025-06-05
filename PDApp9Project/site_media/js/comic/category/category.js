
function getComicByCategory(categoryId){

	setActiveCategory(categoryId);
	var csrftoken =  $('input[name=csrfmiddlewaretoken]').val();
	$.ajax({
            url: '/get_comics_by_category/' + categoryId,
            type: 'POST',
            data: 'csrfmiddlewaretoken=' + csrftoken,
            success: function(data) {
	            $("#detail-main-content").html(data);
	            $('#tab-container').easytabs();
	            $(this).parent().addClass("active_category");
	            
	            loadRatingScore();
	    		hoverComic();
    			category_all_comic_paging();
    			category_new_comic_paging();
    			category_download_comic_paging();
    			category_hot_comic_paging();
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