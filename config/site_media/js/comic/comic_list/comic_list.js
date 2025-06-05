 function loadRatingScore(){
 	// load rating score cho snippet-comic-info
	$("#tab-new-comic .snippet-comic-info .rating-score").each(function(){
		var comic_id = "#tab-new-comic .snippet-comic-info #comic" + $(this).find(".comic_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(comic_id, avgScore, true);
	});
	$("#tab-download-comic .snippet-comic-info .rating-score").each(function(){
		var comic_id = "#tab-download-comic .snippet-comic-info #comic" + $(this).find(".comic_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(comic_id, avgScore, true);
	});
	$("#tab-hot-comic .snippet-comic-info .rating-score").each(function(){
		var comic_id = "#tab-hot-comic .snippet-comic-info #comic" + $(this).find(".comic_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(comic_id, avgScore, true);
	});
	$("#tab-all-comic .snippet-comic-info .rating-score").each(function(){
		var comic_id = "#tab-all-comic .snippet-comic-info #comic" + $(this).find(".comic_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(comic_id, avgScore, true);
	});

	// load rating score cho full-comic-info
	 $("#tab-new-comic .full-comic-info .rating-score").each(function(){
		var comic_id = "#tab-new-comic .full-comic-info #comic" + $(this).find(".comic_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(comic_id, avgScore, true);
	});
	$("#tab-download-comic .full-comic-info .rating-score").each(function(){
		var comic_id = "#tab-download-comic .full-comic-info #comic" + $(this).find(".comic_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(comic_id, avgScore, true);
	});
	$("#tab-hot-comic .full-comic-info .rating-score").each(function(){
		var comic_id = "#tab-hot-comic .full-comic-info #comic" + $(this).find(".comic_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(comic_id, avgScore, true);
	});
	$("#tab-all-comic .full-comic-info .rating-score").each(function(){
		var comic_id = "#tab-all-comic .full-comic-info #comic" + $(this).find(".comic_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(comic_id, avgScore, true);
	});
 }
 
 function hoverComic(){
	$(".comics li").each(function(){
		$(this).hover(function(){
	
			var full = $(this).find(".full-comic-info");	
			var snippet = $(this).find(".snippet-comic-info");
			
			full.css("display", "block");
				
	  	},function(){
	  		var full = $(this).parent().find(".full-comic-info");	
			var snippet = $(this).find(".snippet-comic-info");
			
			full.css("display", "none");
			snippet.css("display", "block");
		});
	});	
 }



 function loadRating(comic_id, avgScore, readOnly){
    	avgScore = avgScore.toFixed(1);
        $(comic_id).raty({
            half:  true,
            start: avgScore,
            click: function(score, evt) {
                voteApp1(score);
            },
            readOnly: readOnly
		});
 }	
 
 function sharer(url) {
	window.open(url);
 }

    function loadRatingScore(){
 	// load rating score cho snippet-ebook-info
	$("#tab-new-ebook .snippet-ebook-info .rating-score").each(function(){
		var ebook_id = "#tab-new-ebook .snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(ebook_id, avgScore, true);
	});
	$("#tab-download-ebook .snippet-ebook-info .rating-score").each(function(){
		var ebook_id = "#tab-download-ebook .snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(ebook_id, avgScore, true);
	});
	$("#tab-hot-ebook .snippet-ebook-info .rating-score").each(function(){
		var ebook_id = "#tab-hot-ebook .snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(ebook_id, avgScore, true);
	});
	$("#tab-all-ebook .snippet-ebook-info .rating-score").each(function(){
		var ebook_id = "#tab-all-ebook .snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(ebook_id, avgScore, true);
	});

	// load rating score cho full-ebook-info
	 $("#tab-new-ebook .full-ebook-info .rating-score").each(function(){
		var ebook_id = "#tab-new-ebook .full-ebook-info #ebook" + $(this).find(".ebook_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(ebook_id, avgScore, true);
	});
	$("#tab-download-ebook .full-ebook-info .rating-score").each(function(){
		var ebook_id = "#tab-download-ebook .full-ebook-info #ebook" + $(this).find(".ebook_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(ebook_id, avgScore, true);
	});
	$("#tab-hot-ebook .full-ebook-info .rating-score").each(function(){
		var ebook_id = "#tab-hot-ebook .full-ebook-info #ebook" + $(this).find(".ebook_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(ebook_id, avgScore, true);
	});
	$("#tab-all-ebook .full-ebook-info .rating-score").each(function(){
		var ebook_id = "#tab-all-ebook .full-ebook-info #ebook" + $(this).find(".ebook_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(ebook_id, avgScore, true);
	});
 }
 
 function hoverEbook(){
	$(".ebooks li").each(function(){
		$(this).hover(function(){
	
			var full = $(this).find(".full-ebook-info");	
			var snippet = $(this).find(".snippet-ebook-info");
			
			full.css("display", "block");
				
	  	},function(){
	  		var full = $(this).parent().find(".full-ebook-info");	
			var snippet = $(this).find(".snippet-ebook-info");
			
			full.css("display", "none");
			snippet.css("display", "block");
		});
	});	
 }
 
 function loadRating(ebook_id, avgScore, readOnly){
    	avgScore = avgScore.toFixed(1);
        $(ebook_id).raty({
            half:  true,
            start: avgScore,
            click: function(score, evt) {
                voteApp1(score);
            },
            readOnly: readOnly
		});
 }	
 
 function sharer(url) {
	window.open(url);
 }
 
$(document).ready(function(){
  				
    		loadRatingScore();
	    	hoverComic();
	    	all_comic_paging();
			new_comic_paging();
			download_comic_paging();
			hot_comic_paging();
			
			comic_comic_paging();
			favorite_comic_paging();
			
			search_comic_paging();
			paging();
    });
     
   
 function all_comic_paging(){
	$( ".all-page-link a" ).each(function( index ) {
		$(this).click(all_comic_page_link_click);
	});
	$(".all-comic-page-1").addClass("selected");
 } 
 function new_comic_paging(){
	$( ".new-page-link a" ).each(function( index ) {
		$(this).click(new_comic_page_link_click);
	});
	$(".new-comic-page-1").addClass("selected");
 } 
 function download_comic_paging(){
	$( ".download-page-link a" ).each(function( index ) {
		$(this).click(download_comic_page_link_click);
	});
	$(".download-comic-page-1").addClass("selected");
 } 
 function hot_comic_paging(){
	$( ".hot-page-link a" ).each(function( index ) {
		$(this).click(hot_comic_page_link_click);
	});
	$(".hot-comic-page-1").addClass("selected");
 } 
 
  function paging(){
	$( ".page-link a" ).each(function( index ) {
		$(this).click(page_link_click);
	});
	$(".page-1").addClass("selected");
 }  
  function page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		var tag_name = $('input[name=tag_name]').val();
		
		$.ajax({
	    	url: "/tag_comic/"+ tag_name + "/" + link + "&ajax=yes",
	        type: "GET",
	        success: function(data) {
	        	$("#main-body").html(data);
	        	
	        	//load lai rating score cho tab-search-comic
				$("#main-body .snippet-comic-info .rating-score").each(function(){
					var comic_id = "#main-body .snippet-comic-info #comic" + $(this).find(".comic_id").val();
					var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
					loadRating(comic_id, avgScore, true);
				});
				$("#main-body .full-comic-info .rating-score").each(function(){
					var comic_id = "#main-body .full-comic-info #comic" + $(this).find(".comic_id").val();
					var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
					loadRating(comic_id, avgScore, true);
				});
			
				hoverComic();
				
				//load lai cac nut so trang
				//lay so trang hien tai lam trang o giua
				 $soTrangHienThi = 3
				 $bien = ($soTrangHienThi - 1)/2
				 $trangCuoi =  $("input[name=last]").val();
				 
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
				 	$('.previous').before('<a class="page-1" href="?page=1">' + "Trang đầu" + '</a>');
				 }
				 if($giua >= ($trangCuoi - $bien)){
				 	$('.last').remove();
				 }
				 
				 $('.change-paging').html('');
				 for($i = $dau; $i <= $cuoi; $i++){
				 	$('.change-paging').append('<a class="page-'+ $i +'" href="?page='+ $i +'">' + $i + '</a>');
				 }
				 
				
				//load lai su kien phan trang
				$( ".page-link a" ).each(function( index ) {
					$(this).click(page_link_click);
					$(this).removeClass("selected");
				});
				
				$(".page-"+page).addClass("selected");
				
				$('#main-body').css({"padding-top":"35px"});
		    }
		        
		
	    });  
	
		return false;
		
	}
 
 function search_comic_paging(){
	$( ".comic-page-link a" ).each(function( index ) {
		$(this).click(search_comic_page_link_click);
	});
	$(".search-comic-page-1").addClass("selected");
 }  
  function search_comic_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		var keyword = $('#content input[name=keyword]').val();
		
		var has_tab = $('#content input[name=has-tab]').val();

		if(has_tab == "1"){
			var tab_search_comic = $("#tab-search-comics");
		}else{
			var tab_search_comic = $("#search-results");
		}
		
		tab_search_comic.load("/search/" + link + "&ajax=yes" +"&keyword=" + keyword , null, function(){
			
			//load lai rating score cho tab-search-comic
			$("#tab-search-comics .snippet-comic-info .rating-score").each(function(){
				var comic_id = "#tab-search-comics .snippet-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			$("#tab-search-comics .full-comic-info .rating-score").each(function(){
				var comic_id = "#tab-search-comics .full-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			
			//load lai su kien hover cho comic
			hoverComic();
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=comic-last]").val();
			 
			 if(page == "Trang đầu"){
			 	page = "1";
			 }else if(page=="Trang cuối"){
			 	page =  $trangCuoi;
			 }else if(page == "&gt;&gt;" || page == "&lt;&lt;"){
			 	page = link.substr(12);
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
			 	$('.comic-previous').before('<a class="search-comic-page-1" href="?page_comic=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.comic-last').remove();
			 }
			 
			 $('.comic-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.comic-change-paging').append('<a class="search-comic-page-'+ $i +'" href="?page_comic='+ $i +'">' + $i + '</a>');
			 }
			 
			
			//load lai su kien phan trang
			$( ".comic-page-link a" ).each(function( index ) {
				$(this).click(search_comic_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".search-comic-page-"+page).addClass("selected");
		});
		return false;
		
	}
 
 function favorite_comic_paging(){
	$( ".comic-page-link a" ).each(function( index ) {
		$(this).click(favorite_comic_page_link_click);
	});
	$(".favorite-comic-page-1").addClass("selected");
 }  
  function favorite_comic_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_favorite_comic = $("#tab-favorite-comics");
		tab_favorite_comic.load("/get_favorite_store_by_user/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-favorite-comic
			$("#tab-favorite-comics .snippet-comic-info .rating-score").each(function(){
				var comic_id = "#tab-favorite-comics .snippet-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			$("#tab-favorite-comics .full-comic-info .rating-score").each(function(){
				var comic_id = "#tab-favorite-comics .full-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			
			//load lai su kien hover cho comic
			hoverComic();
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=comic-last]").val();
			 
			 if(page == "Trang đầu"){
			 	page = "1";
			 }else if(page=="Trang cuối"){
			 	page =  $trangCuoi;
			 }else if(page == "&gt;&gt;" || page == "&lt;&lt;"){
			 	page = link.substr(12);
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
			 	$('.comic-previous').before('<a class="favorite-comic-page-1" href="?page_comic=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.comic-last').remove();
			 }
			 
			 $('.comic-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.comic-change-paging').append('<a class="favorite-comic-page-'+ $i +'" href="?page_comic='+ $i +'">' + $i + '</a>');
			 }
			 
			
			//load lai su kien phan trang
			$( ".comic-page-link a" ).each(function( index ) {
				$(this).click(favorite_comic_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".favorite-comic-page-"+page).addClass("selected");
		});
		return false;
		
	}
 
 
 function comic_comic_paging(){
	$( ".comic-page-link a" ).each(function( index ) {
		$(this).click(comic_comic_page_link_click);
	});
	$(".comic-comic-page-1").addClass("selected");
 }  
  function comic_comic_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_comic_comic = $("#tab-rated-comics");
		tab_comic_comic.load("/get_rating_store_by_user/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-comic-comic
			$("#tab-rated-comics .snippet-comic-info .rating-score").each(function(){
				var comic_id = "#tab-rated-comics .snippet-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			$("#tab-rated-comics .full-comic-info .rating-score").each(function(){
				var comic_id = "#tab-rated-comics .full-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			
			//load lai su kien hover cho comic
			hoverComic();
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=comic-last]").val();
			 
			 if(page == "Trang đầu"){
			 	page = "1";
			 }else if(page=="Trang cuối"){
			 	page =  $trangCuoi;
			 }else if(page == "&gt;&gt;" || page == "&lt;&lt;"){
			 	page = link.substr(12);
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
			 	$('.comic-previous').before('<a class="comic-comic-page-1" href="?page_comic=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.comic-last').remove();
			 }
			 
			 $('.comic-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.comic-change-paging').append('<a class="comic-comic-page-'+ $i +'" href="?page_comic='+ $i +'">' + $i + '</a>');
			 }
			 
			
			//load lai su kien phan trang
			$( ".comic-page-link a" ).each(function( index ) {
				$(this).click(comic_comic_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".comic-comic-page-"+page).addClass("selected");
		});
		return false;
		
	}
 
function all_comic_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_all_comic = $("#tab-all-comic");
		tab_all_comic.load("/get_comic_page/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-all-comic
			$("#tab-all-comic .snippet-comic-info .rating-score").each(function(){
				var comic_id = "#tab-all-comic .snippet-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			$("#tab-all-comic .full-comic-info .rating-score").each(function(){
				var comic_id = "#tab-all-comic .full-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			
			//load lai su kien hover cho comic
			hoverComic();
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=all-last]").val();
			 
			 if(page == "Trang đầu"){
			 	page = "1";
			 }else if(page=="Trang cuối"){
			 	page =  $trangCuoi;
			 }else if(page == "&gt;&gt;" || page == "&lt;&lt;"){
			 	page = link.substr(10);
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
			 	$('.all-previous').before('<a class="all-comic-page-1" href="?page_all=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.all-last').remove();
			 }
			 
			 $('.all-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.all-change-paging').append('<a class="all-comic-page-'+ $i +'" href="?page_all='+ $i +'">' + $i + '</a>');
			 }
			 
			
			//load lai su kien phan trang
			$( ".all-page-link a" ).each(function( index ) {
				$(this).click(all_comic_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".all-comic-page-"+page).addClass("selected");
		});
		return false;
		
	}
function new_comic_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_new_comic = $("#tab-new-comic");
		tab_new_comic.load("/get_comic_page/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-new-comic
			$("#tab-new-comic .snippet-comic-info .rating-score").each(function(){
				var comic_id = "#tab-new-comic .snippet-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			$("#tab-new-comic .full-comic-info .rating-score").each(function(){
				var comic_id = "#tab-new-comic .full-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			
			//load lai su kien hover cho comic
			hoverComic();
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=new-last]").val();
			 
			 if(page == "Trang đầu"){
			 	page = "1";
			 }else if(page=="Trang cuối"){
			 	page =  $trangCuoi;
			 }else if(page == "&gt;&gt;" || page == "&lt;&lt;"){
			 	page = link.substr(10);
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
			 	$('.new-previous').before('<a class="new-comic-page-1" href="?page_new=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.new-last').remove();
			 }
			 
			 
			 $('.new-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.new-change-paging').append('<a class="new-comic-page-'+ $i +'" href="?page_new='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".new-page-link a" ).each(function( index ) {
				$(this).click(new_comic_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".new-comic-page-"+page).addClass("selected");
		});
		return false;
		
	}
function download_comic_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_download_comic = $("#tab-download-comic");
		tab_download_comic.load("/get_comic_page/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-download-comic
			$("#tab-download-comic .snippet-comic-info .rating-score").each(function(){
				var comic_id = "#tab-download-comic .snippet-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			$("#tab-download-comic .full-comic-info .rating-score").each(function(){
				var comic_id = "#tab-download-comic .full-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			
			//load lai su kien hover cho comic
			hoverComic();
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=download-last]").val();
			 
			 if(page == "Trang đầu"){
			 	page = "1";
			 }else if(page=="Trang cuối"){
			 	page =  $trangCuoi;
			 }else if(page == "&gt;&gt;" || page == "&lt;&lt;"){
			 	page = link.substr(15);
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
			 	$('.download-previous').before('<a class="download-comic-page-1" href="?page_download=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.download-last').remove();
			 }
			 
			 
			 $('.download-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.download-change-paging').append('<a class="download-comic-page-'+ $i +'" href="?page_download='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".download-page-link a" ).each(function( index ) {
				$(this).click(download_comic_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".download-comic-page-"+page).addClass("selected");
		});
		return false;
		
	}
function hot_comic_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_hot_comic = $("#tab-hot-comic");
		tab_hot_comic.load("/get_comic_page/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-hot-comic
			$("#tab-hot-comic .snippet-comic-info .rating-score").each(function(){
				var comic_id = "#tab-hot-comic .snippet-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			$("#tab-hot-comic .full-comic-info .rating-score").each(function(){
				var comic_id = "#tab-hot-comic .full-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			
			//load lai su kien hover cho comic
			hoverComic();
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=hot-last]").val();
			 
			 if(page == "Trang đầu"){
			 	page = "1";
			 }else if(page=="Trang cuối"){
			 	page =  $trangCuoi;
			 }else if(page == "&gt;&gt;" || page == "&lt;&lt;"){
			 	page = link.substr(10);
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
			 	$('.hot-previous').before('<a class="hot-comic-page-1" href="?page_hot=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.hot-last').remove();
			 }
			 
			 
			 $('.hot-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.hot-change-paging').append('<a class="hot-comic-page-'+ $i +'" href="?page_hot='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".hot-page-link a" ).each(function( index ) {
				$(this).click(hot_comic_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".hot-comic-page-"+page).addClass("selected");
		});
		return false;
		
	}

function category_all_comic_paging(){
	$( ".all-page-link a" ).each(function( index ) {
		$(this).click(category_all_comic_page_link_click);
	});
	$(".all-comic-page-1").addClass("selected");
 }
 function category_new_comic_paging(){
	$( ".new-page-link a" ).each(function( index ) {
		$(this).click(category_new_comic_page_link_click);
	});
	$(".new-comic-page-1").addClass("selected");
 } 
 function category_download_comic_paging(){
	$( ".download-page-link a" ).each(function( index ) {
		$(this).click(category_download_comic_page_link_click);
	});
	$(".download-comic-page-1").addClass("selected");
 }
 function category_hot_comic_paging(){
	$( ".hot-page-link a" ).each(function( index ) {
		$(this).click(category_hot_comic_page_link_click);
	});
	$(".hot-comic-page-1").addClass("selected");
 }

function category_all_comic_page_link_click(){
		
		var categoryId = $(".active_category").attr("id");
		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_all_comic = $("#tab-all-comic");
		tab_all_comic.load("/get_comics_by_category/"+ categoryId + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-all-comic
			$("#tab-all-comic .snippet-comic-info .rating-score").each(function(){
				var comic_id = "#tab-all-comic .snippet-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			$("#tab-all-comic .full-comic-info .rating-score").each(function(){
				var comic_id = "#tab-all-comic .full-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			
			//load lai su kien hover cho comic
			hoverComic();
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=all-last]").val();
			 
			 if(page == "Trang đầu"){
			 	page = "1";
			 }else if(page=="Trang cuối"){
			 	page =  $trangCuoi;
			 }else if(page == "&gt;&gt;" || page == "&lt;&lt;"){
			 	page = link.substr(10);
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
			 	$('.all-previous').before('<a class="all-comic-page-1" href="?page_all=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.all-last').remove();
			 }
			 
			 
			 $('.all-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.all-change-paging').append('<a class="all-comic-page-'+ $i +'" href="?page_all='+ $i +'">' + $i + '</a>');
			 }
			 
			
			//load lai su kien phan trang cho cac nut
			$( ".all-page-link a" ).each(function( index ) {
				$(this).click(category_all_comic_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".all-comic-page-"+page).addClass("selected");
		});
		return false;	
	}
function category_new_comic_page_link_click(){
		
		var categoryId = $(".active_category").attr("id");
		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_new_comic = $("#tab-new-comic");
		tab_new_comic.load("/get_comics_by_category/"+ categoryId + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-new-comic
			$("#tab-new-comic .snippet-comic-info .rating-score").each(function(){
				var comic_id = "#tab-new-comic .snippet-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			$("#tab-new-comic .full-comic-info .rating-score").each(function(){
				var comic_id = "#tab-new-comic .full-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			
			//load lai su kien hover cho comic
			hoverComic();
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=new-last]").val();
			 
			 if(page == "Trang đầu"){
			 	page = "1";
			 }else if(page=="Trang cuối"){
			 	page =  $trangCuoi;
			 }else if(page == "&gt;&gt;" || page == "&lt;&lt;"){
			 	page = link.substr(10);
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
			 	$('.new-previous').before('<a class="new-comic-page-1" href="?page_new=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.new-last').remove();
			 }
			 
			 
			 $('.new-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.new-change-paging').append('<a class="new-comic-page-'+ $i +'" href="?page_new='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".new-page-link a" ).each(function( index ) {
				$(this).click(category_new_comic_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".new-comic-page-"+page).addClass("selected");
		});
		return false;	
	}
function category_download_comic_page_link_click(){
		
		var categoryId = $(".active_category").attr("id");
		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_download_comic = $("#tab-download-comic");
		tab_download_comic.load("/get_comics_by_category/"+ categoryId + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-download-comic
			$("#tab-download-comic .snippet-comic-info .rating-score").each(function(){
				var comic_id = "#tab-download-comic .snippet-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			$("#tab-download-comic .full-comic-info .rating-score").each(function(){
				var comic_id = "#tab-download-comic .full-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			
			//load lai su kien hover cho comic
			hoverComic();
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=download-last]").val();
			 
			 if(page == "Trang đầu"){
			 	page = "1";
			 }else if(page=="Trang cuối"){
			 	page =  $trangCuoi;
			 }else if(page == "&gt;&gt;" || page == "&lt;&lt;"){
			 	page = link.substr(15);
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
			 	$('.download-previous').before('<a class="download-comic-page-1" href="?page_download=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.download-last').remove();
			 }
			 
			 
			 $('.download-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.download-change-paging').append('<a class="download-comic-page-'+ $i +'" href="?page_download='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".download-page-link a" ).each(function( index ) {
				$(this).click(category_download_comic_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".download-comic-page-"+page).addClass("selected");
		});
		return false;	
	}
function category_hot_comic_page_link_click(){
		
		var categoryId = $(".active_category").attr("id");
		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_hot_comic = $("#tab-hot-comic");
		tab_hot_comic.load("/get_comics_by_category/"+ categoryId + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-hot-comic
			$("#tab-hot-comic .snippet-comic-info .rating-score").each(function(){
				var comic_id = "#tab-hot-comic .snippet-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			$("#tab-hot-comic .full-comic-info .rating-score").each(function(){
				var comic_id = "#tab-hot-comic .full-comic-info #comic" + $(this).find(".comic_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(comic_id, avgScore, true);
			});
			
			//load lai su kien hover cho comic
			hoverComic();
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=hot-last]").val();
			 
			 if(page == "Trang đầu"){
			 	page = "1";
			 }else if(page=="Trang cuối"){
			 	page =  $trangCuoi;
			 }else if(page == "&gt;&gt;" || page == "&lt;&lt;"){
			 	page = link.substr(10);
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
			 	$('.hot-previous').before('<a class="hot-comic-page-1" href="?page_hot=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.hot-last').remove();
			 }
			 
			 
			 $('.hot-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.hot-change-paging').append('<a class="hot-comic-page-'+ $i +'" href="?page_hot='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".hot-page-link a" ).each(function( index ) {
				$(this).click(category_hot_comic_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".hot-comic-page-"+page).addClass("selected");
		});
		return false;	
	}