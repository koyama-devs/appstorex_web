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
	    	hoverEbook();
	    	all_ebook_paging();
			new_ebook_paging();
			download_ebook_paging();
			hot_ebook_paging();
			
			ebook_ebook_paging();
			favorite_ebook_paging();
			
			search_ebook_paging();
			paging();
    });
    
 
 function all_ebook_paging(){
	$( ".all-page-link a" ).each(function( index ) {
		$(this).click(all_ebook_page_link_click);
	});
	$(".all-ebook-page-1").addClass("selected");
 } 
 function new_ebook_paging(){
	$( ".new-page-link a" ).each(function( index ) {
		$(this).click(new_ebook_page_link_click);
	});
	$(".new-ebook-page-1").addClass("selected");
 } 
 function download_ebook_paging(){
	$( ".download-page-link a" ).each(function( index ) {
		$(this).click(download_ebook_page_link_click);
	});
	$(".download-ebook-page-1").addClass("selected");
 } 
 function hot_ebook_paging(){
	$( ".hot-page-link a" ).each(function( index ) {
		$(this).click(hot_ebook_page_link_click);
	});
	$(".hot-ebook-page-1").addClass("selected");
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
	    	url: "/tag_ebook/"+ tag_name + "/" + link + "&ajax=yes",
	        type: "GET",
	        success: function(data) {
	        	$("#main-body").html(data);
	        	
	        	//load lai rating score cho tab-search-ebook
				$("#main-body .snippet-ebook-info .rating-score").each(function(){
					var ebook_id = "#main-body .snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
					var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
					loadRating(ebook_id, avgScore, true);
				});
				$("#main-body .full-ebook-info .rating-score").each(function(){
					var ebook_id = "#main-body .full-ebook-info #ebook" + $(this).find(".ebook_id").val();
					var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
					loadRating(ebook_id, avgScore, true);
				});
			
				hoverEbook();
				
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
 
 function search_ebook_paging(){
	$( ".ebook-page-link a" ).each(function( index ) {
		$(this).click(search_ebook_page_link_click);
	});
	$(".search-ebook-page-1").addClass("selected");
 }  
  function search_ebook_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		var keyword = $('#content input[name=keyword]').val();

		var has_tab = $('#content input[name=has-tab]').val();

		if(has_tab == "1"){
			var tab_search_ebook = $("#tab-search-ebooks");
		}else{
			var tab_search_ebook = $("#search-results");
		}

		tab_search_ebook.load("/search/" + link + "&ajax=yes" +"&keyword=" + keyword , null, function(){
			
			//load lai rating score cho tab-search-ebook
			$("#tab-search-ebooks .snippet-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-search-ebooks .snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			$("#tab-search-ebooks .full-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-search-ebooks .full-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			
			//load lai su kien hover cho ebook
			hoverEbook();
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=ebook-last]").val();
			 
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
			 	$('.ebook-previous').before('<a class="search-ebook-page-1" href="?page_ebook=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.ebook-last').remove();
			 }
			 
			 $('.ebook-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.ebook-change-paging').append('<a class="search-ebook-page-'+ $i +'" href="?page_ebook='+ $i +'">' + $i + '</a>');
			 }
			 
			
			//load lai su kien phan trang
			$( ".ebook-page-link a" ).each(function( index ) {
				$(this).click(search_ebook_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".search-ebook-page-"+page).addClass("selected");
		});
		return false;
		
	}
 
 
function favorite_ebook_paging(){
	$( ".ebook-page-link a" ).each(function( index ) {
		$(this).click(favorite_ebook_page_link_click);
	});
	$(".favorite-ebook-page-1").addClass("selected");
 }  
  function favorite_ebook_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_favorite_ebook = $("#tab-favorite-ebooks");
		tab_favorite_ebook.load("/get_favorite_store_by_user/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-favorite-ebook
			$("#tab-favorite-ebooks .snippet-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-favorite-ebooks .snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			$("#tab-favorite-ebooks .full-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-favorite-ebooks .full-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			
			//load lai su kien hover cho ebook
			hoverEbook();
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=ebook-last]").val();
			 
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
			 	$('.ebook-previous').before('<a class="favorite-ebook-page-1" href="?page_ebook=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.ebook-last').remove();
			 }
			 
			 $('.ebook-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.ebook-change-paging').append('<a class="favorite-ebook-page-'+ $i +'" href="?page_ebook='+ $i +'">' + $i + '</a>');
			 }
			 
			
			//load lai su kien phan trang
			$( ".ebook-page-link a" ).each(function( index ) {
				$(this).click(favorite_ebook_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".favorite-ebook-page-"+page).addClass("selected");
		});
		return false;
		
	} 
 
function ebook_ebook_paging(){
	$( ".ebook-page-link a" ).each(function( index ) {
		$(this).click(ebook_ebook_page_link_click);
	});
	$(".ebook-ebook-page-1").addClass("selected");
 }  
  function ebook_ebook_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_ebook_ebook = $("#tab-rated-ebooks");
		tab_ebook_ebook.load("/get_rating_store_by_user/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-ebook-ebook
			$("#tab-rated-ebooks .snippet-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-rated-ebooks .snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			$("#tab-rated-ebooks .full-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-rated-ebooks .full-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			
			//load lai su kien hover cho ebook
			hoverEbook();
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=ebook-last]").val();
			 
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
			 	$('.ebook-previous').before('<a class="ebook-ebook-page-1" href="?page_ebook=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.ebook-last').remove();
			 }
			 
			 $('.ebook-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.ebook-change-paging').append('<a class="ebook-ebook-page-'+ $i +'" href="?page_ebook='+ $i +'">' + $i + '</a>');
			 }
			 
			
			//load lai su kien phan trang
			$( ".ebook-page-link a" ).each(function( index ) {
				$(this).click(ebook_ebook_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".ebook-ebook-page-"+page).addClass("selected");
		});
		return false;
		
	}
 
 
function all_ebook_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_all_ebook = $("#tab-all-ebook");
		tab_all_ebook.load("/get_ebook_page/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-all-ebook
			$("#tab-all-ebook .snippet-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-all-ebook .snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			$("#tab-all-ebook .full-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-all-ebook .full-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			
			//load lai su kien hover cho ebook
			hoverEbook();
			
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
			 	$('.all-previous').before('<a class="all-ebook-page-1" href="?page_all=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.all-last').remove();
			 }
			 
			 $('.all-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.all-change-paging').append('<a class="all-ebook-page-'+ $i +'" href="?page_all='+ $i +'">' + $i + '</a>');
			 }
			 
			
			//load lai su kien phan trang
			$( ".all-page-link a" ).each(function( index ) {
				$(this).click(all_ebook_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".all-ebook-page-"+page).addClass("selected");
		});
		return false;
		
	}
function new_ebook_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_new_ebook = $("#tab-new-ebook");
		tab_new_ebook.load("/get_ebook_page/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-new-ebook
			$("#tab-new-ebook .snippet-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-new-ebook .snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			$("#tab-new-ebook .full-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-new-ebook .full-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			
			//load lai su kien hover cho ebook
			hoverEbook();
			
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
			 	$('.new-previous').before('<a class="new-ebook-page-1" href="?page_new=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.new-last').remove();
			 }
			 
			 
			 $('.new-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.new-change-paging').append('<a class="new-ebook-page-'+ $i +'" href="?page_new='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".new-page-link a" ).each(function( index ) {
				$(this).click(new_ebook_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".new-ebook-page-"+page).addClass("selected");
		});
		return false;
		
	}
function download_ebook_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_download_ebook = $("#tab-download-ebook");
		tab_download_ebook.load("/get_ebook_page/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-download-ebook
			$("#tab-download-ebook .snippet-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-download-ebook .snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			$("#tab-download-ebook .full-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-download-ebook .full-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			
			//load lai su kien hover cho ebook
			hoverEbook();
			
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
			 	$('.download-previous').before('<a class="download-ebook-page-1" href="?page_download=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.download-last').remove();
			 }
			 
			 
			 $('.download-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.download-change-paging').append('<a class="download-ebook-page-'+ $i +'" href="?page_download='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".download-page-link a" ).each(function( index ) {
				$(this).click(download_ebook_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".download-ebook-page-"+page).addClass("selected");
		});
		return false;
		
	}
function hot_ebook_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_hot_ebook = $("#tab-hot-ebook");
		tab_hot_ebook.load("/get_ebook_page/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-hot-ebook
			$("#tab-hot-ebook .snippet-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-hot-ebook .snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			$("#tab-hot-ebook .full-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-hot-ebook .full-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			
			//load lai su kien hover cho ebook
			hoverEbook();
			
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
			 	$('.hot-previous').before('<a class="hot-ebook-page-1" href="?page_hot=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.hot-last').remove();
			 }
			 
			 
			 $('.hot-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.hot-change-paging').append('<a class="hot-ebook-page-'+ $i +'" href="?page_hot='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".hot-page-link a" ).each(function( index ) {
				$(this).click(hot_ebook_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".hot-ebook-page-"+page).addClass("selected");
		});
		return false;
		
	}

function category_all_ebook_paging(){
	$( ".all-page-link a" ).each(function( index ) {
		$(this).click(category_all_ebook_page_link_click);
	});
	$(".all-ebook-page-1").addClass("selected");
 }
 function category_new_ebook_paging(){
	$( ".new-page-link a" ).each(function( index ) {
		$(this).click(category_new_ebook_page_link_click);
	});
	$(".new-ebook-page-1").addClass("selected");
 } 
 function category_download_ebook_paging(){
	$( ".download-page-link a" ).each(function( index ) {
		$(this).click(category_download_ebook_page_link_click);
	});
	$(".download-ebook-page-1").addClass("selected");
 }
 function category_hot_ebook_paging(){
	$( ".hot-page-link a" ).each(function( index ) {
		$(this).click(category_hot_ebook_page_link_click);
	});
	$(".hot-ebook-page-1").addClass("selected");
 }

function category_all_ebook_page_link_click(){
		
		var categoryId = $(".active_category").attr("id");
		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_all_ebook = $("#tab-all-ebook");
		tab_all_ebook.load("/get_ebooks_by_category/"+ categoryId + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-all-ebook
			$("#tab-all-ebook .snippet-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-all-ebook .snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			$("#tab-all-ebook .full-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-all-ebook .full-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			
			//load lai su kien hover cho ebook
			hoverEbook();
			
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
			 	$('.all-previous').before('<a class="all-ebook-page-1" href="?page_all=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.all-last').remove();
			 }
			 
			 
			 $('.all-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.all-change-paging').append('<a class="all-ebook-page-'+ $i +'" href="?page_all='+ $i +'">' + $i + '</a>');
			 }
			 
			
			//load lai su kien phan trang cho cac nut
			$( ".all-page-link a" ).each(function( index ) {
				$(this).click(category_all_ebook_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".all-ebook-page-"+page).addClass("selected");
		});
		return false;	
	}
function category_new_ebook_page_link_click(){
		
		var categoryId = $(".active_category").attr("id");
		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_new_ebook = $("#tab-new-ebook");
		tab_new_ebook.load("/get_ebooks_by_category/"+ categoryId + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-new-ebook
			$("#tab-new-ebook .snippet-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-new-ebook .snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			$("#tab-new-ebook .full-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-new-ebook .full-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			
			//load lai su kien hover cho ebook
			hoverEbook();
			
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
			 	$('.new-previous').before('<a class="new-ebook-page-1" href="?page_new=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.new-last').remove();
			 }
			 
			 
			 $('.new-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.new-change-paging').append('<a class="new-ebook-page-'+ $i +'" href="?page_new='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".new-page-link a" ).each(function( index ) {
				$(this).click(category_new_ebook_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".new-ebook-page-"+page).addClass("selected");
		});
		return false;	
	}
function category_download_ebook_page_link_click(){
		
		var categoryId = $(".active_category").attr("id");
		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_download_ebook = $("#tab-download-ebook");
		tab_download_ebook.load("/get_ebooks_by_category/"+ categoryId + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-download-ebook
			$("#tab-download-ebook .snippet-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-download-ebook .snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			$("#tab-download-ebook .full-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-download-ebook .full-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			
			//load lai su kien hover cho ebook
			hoverEbook();
			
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
			 	$('.download-previous').before('<a class="download-ebook-page-1" href="?page_download=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.download-last').remove();
			 }
			 
			 
			 $('.download-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.download-change-paging').append('<a class="download-ebook-page-'+ $i +'" href="?page_download='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".download-page-link a" ).each(function( index ) {
				$(this).click(category_download_ebook_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".download-ebook-page-"+page).addClass("selected");
		});
		return false;	
	}
function category_hot_ebook_page_link_click(){
		
		var categoryId = $(".active_category").attr("id");
		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_hot_ebook = $("#tab-hot-ebook");
		tab_hot_ebook.load("/get_ebooks_by_category/"+ categoryId + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-hot-ebook
			$("#tab-hot-ebook .snippet-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-hot-ebook .snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			$("#tab-hot-ebook .full-ebook-info .rating-score").each(function(){
				var ebook_id = "#tab-hot-ebook .full-ebook-info #ebook" + $(this).find(".ebook_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(ebook_id, avgScore, true);
			});
			
			//load lai su kien hover cho ebook
			hoverEbook();
			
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
			 	$('.hot-previous').before('<a class="hot-ebook-page-1" href="?page_hot=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.hot-last').remove();
			 }
			 
			 
			 $('.hot-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.hot-change-paging').append('<a class="hot-ebook-page-'+ $i +'" href="?page_hot='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".hot-page-link a" ).each(function( index ) {
				$(this).click(category_hot_ebook_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".hot-ebook-page-"+page).addClass("selected");
		});
		return false;	
	}