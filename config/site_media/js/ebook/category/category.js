
function getEbookByCategory(categoryId){

	setActiveCategory(categoryId);
	var csrftoken =  $('input[name=csrfmiddlewaretoken]').val();
	$.ajax({
            url: '/get_ebooks_by_category/' + categoryId,
            type: 'POST',
            data: 'csrfmiddlewaretoken=' + csrftoken,
            success: function(data) {
	            $("#detail-main-content").html(data);
	            $('#tab-container').easytabs();
	            $(this).parent().addClass("active_category");
	            
	            loadRatingScore();
	    		hoverEbook();
    			category_all_ebook_paging();
    			category_new_ebook_paging();
    			category_download_ebook_paging();
    			category_hot_ebook_paging();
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