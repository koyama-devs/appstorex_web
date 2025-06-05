 function loadRatingScore(){
 	// load rating score cho snippet-app-info
	$("#tab-new-app .snippet-app-info .rating-score").each(function(){
		var app_id = "#tab-new-app .snippet-app-info #app" + $(this).find(".app_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(app_id, avgScore, true);
	});
	$("#tab-download-app .snippet-app-info .rating-score").each(function(){
		var app_id = "#tab-download-app .snippet-app-info #app" + $(this).find(".app_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(app_id, avgScore, true);
	});
	$("#tab-hot-app .snippet-app-info .rating-score").each(function(){
		var app_id = "#tab-hot-app .snippet-app-info #app" + $(this).find(".app_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(app_id, avgScore, true);
	});
	$("#tab-all-app .snippet-app-info .rating-score").each(function(){
		var app_id = "#tab-all-app .snippet-app-info #app" + $(this).find(".app_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(app_id, avgScore, true);
	});

	// load rating score cho full-app-info
	 $("#tab-new-app .full-app-info .rating-score").each(function(){
		var app_id = "#tab-new-app .full-app-info #app" + $(this).find(".app_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(app_id, avgScore, true);
	});
	$("#tab-download-app .full-app-info .rating-score").each(function(){
		var app_id = "#tab-download-app .full-app-info #app" + $(this).find(".app_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(app_id, avgScore, true);
	});
	$("#tab-hot-app .full-app-info .rating-score").each(function(){
		var app_id = "#tab-hot-app .full-app-info #app" + $(this).find(".app_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(app_id, avgScore, true);
	});
	$("#tab-all-app .full-app-info .rating-score").each(function(){
		var app_id = "#tab-all-app .full-app-info #app" + $(this).find(".app_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(app_id, avgScore, true);
	});
 }
 
 function hoverApp(){
	$(".apps li").each(function(){
		$(this).hover(function(){
	
			var full = $(this).find(".full-app-info");	
			var snippet = $(this).find(".snippet-app-info");
			
			full.css("display", "block");
				
	  	},function(){
	  		var full = $(this).parent().find(".full-app-info");	
			var snippet = $(this).find(".snippet-app-info");
			
			full.css("display", "none");
			snippet.css("display", "block");
		});
	});	
 }
 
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
 }	
 
 function sharer(url) {
	window.open(url);
 }
 
  $(document).ready(function(){
  				
    		loadRatingScore();
	    	hoverApp();
	    	all_app_paging();
			new_app_paging();
			download_app_paging();
			hot_app_paging();
			
			app_app_paging();
			favorite_app_paging();
			
			search_app_paging();
			paging();
    });
    
 function all_app_paging(){
	$( ".all-page-link a" ).each(function( index ) {
		$(this).click(all_app_page_link_click);
	});
	$(".all-app-page-1").addClass("selected");
 } 
 function new_app_paging(){
	$( ".new-page-link a" ).each(function( index ) {
		$(this).click(new_app_page_link_click);
	});
	$(".new-app-page-1").addClass("selected");
 } 
 function download_app_paging(){
	$( ".download-page-link a" ).each(function( index ) {
		$(this).click(download_app_page_link_click);
	});
	$(".download-app-page-1").addClass("selected");
 } 
 function hot_app_paging(){
	$( ".hot-page-link a" ).each(function( index ) {
		$(this).click(hot_app_page_link_click);
	});
	$(".hot-app-page-1").addClass("selected");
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
	    	url: "/tag_app/"+ tag_name + "/" + link + "&ajax=yes",
	        type: "GET",
	        success: function(data) {
	        	$("#main-body").html(data);
	        	
	        	//load lai rating score cho tab-search-app
				$("#main-body .snippet-app-info .rating-score").each(function(){
					var app_id = "#main-body .snippet-app-info #app" + $(this).find(".app_id").val();
					var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
					loadRating(app_id, avgScore, true);
				});
				$("#main-body .full-app-info .rating-score").each(function(){
					var app_id = "#main-body .full-app-info #app" + $(this).find(".app_id").val();
					var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
					loadRating(app_id, avgScore, true);
				});
				
				hoverApp();
				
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
 
  function search_app_paging(){
	$( ".app-page-link a" ).each(function( index ) {
		$(this).click(search_app_page_link_click);
	});
	$(".search-app-page-1").addClass("selected");
 }  
  function search_app_page_link_click(){
		var page = $(this).html();
		var link = $(this).attr("href");
		var keyword = $('#content input[name=keyword]').val();
		
		var has_tab = $('#content input[name=has-tab]').val();

		if(has_tab == "1"){
			var tab_search_app = $("#tab-search-apps");
		}else{
			var tab_search_app = $("#search-results");
		}

		tab_search_app.load("/search/" + link + "&ajax=yes" +"&keyword=" + keyword , null, function(){
			
			//load lai rating score cho tab-search-app
			$("#tab-search-apps .snippet-app-info .rating-score").each(function(){
				var app_id = "#tab-search-apps .snippet-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			$("#tab-search-apps .full-app-info .rating-score").each(function(){
				var app_id = "#tab-search-apps .full-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			
			//load lai su kien hover cho app
			hoverApp();
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=app-last]").val();
			 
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
			 	$('.app-previous').before('<a class="search-app-page-1" href="?page_app=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.app-last').remove();
			 }
			 
			 $('.app-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.app-change-paging').append('<a class="search-app-page-'+ $i +'" href="?page_app='+ $i +'">' + $i + '</a>');
			 }
			 
			
			//load lai su kien phan trang
			$( ".app-page-link a" ).each(function( index ) {
				$(this).click(search_app_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".search-app-page-"+page).addClass("selected");
		});
		return false;
		
	}
 
 
 
  function favorite_app_paging(){
	$( ".app-page-link a" ).each(function( index ) {
		$(this).click(favorite_app_page_link_click);
	});
	$(".favorite-app-page-1").addClass("selected");
 }  
  function favorite_app_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_favorite_app = $("#tab-favorite-apps");
		tab_favorite_app.load("/get_favorite_store_by_user/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-favorite-app
			$("#tab-favorite-apps .snippet-app-info .rating-score").each(function(){
				var app_id = "#tab-favorite-apps .snippet-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			$("#tab-favorite-apps .full-app-info .rating-score").each(function(){
				var app_id = "#tab-favorite-apps .full-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			
			//load lai su kien hover cho app
			hoverEbook();
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=app-last]").val();
			 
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
			 	$('.app-previous').before('<a class="favorite-app-page-1" href="?page_app=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.app-last').remove();
			 }
			 
			 $('.app-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.app-change-paging').append('<a class="favorite-app-page-'+ $i +'" href="?page_app='+ $i +'">' + $i + '</a>');
			 }
			 
			
			//load lai su kien phan trang
			$( ".app-page-link a" ).each(function( index ) {
				$(this).click(favorite_app_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".favorite-app-page-"+page).addClass("selected");
		});
		return false;
		
	}
  
 function app_app_paging(){
	$( ".app-page-link a" ).each(function( index ) {
		$(this).click(app_app_page_link_click);
	});
	$(".app-app-page-1").addClass("selected");
 }  
  function app_app_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_app_app = $("#tab-rated-apps");
		tab_app_app.load("/get_rating_store_by_user/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-app-app
			$("#tab-rated-apps .snippet-app-info .rating-score").each(function(){
				var app_id = "#tab-rated-apps .snippet-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			$("#tab-rated-apps .full-app-info .rating-score").each(function(){
				var app_id = "#tab-rated-apps .full-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			
			//load lai su kien hover cho app
			hoverEbook();
			
			//load lai cac nut so trang
			//lay so trang hien tai lam trang o giua
			 $soTrangHienThi = 3
			 $bien = ($soTrangHienThi - 1)/2
			 $trangCuoi =  $("input[name=app-last]").val();
			 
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
			 	$('.app-previous').before('<a class="app-app-page-1" href="?page_app=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.app-last').remove();
			 }
			 
			 $('.app-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.app-change-paging').append('<a class="app-app-page-'+ $i +'" href="?page_app='+ $i +'">' + $i + '</a>');
			 }
			 
			
			//load lai su kien phan trang
			$( ".app-page-link a" ).each(function( index ) {
				$(this).click(app_app_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".app-app-page-"+page).addClass("selected");
		});
		return false;
		
	}
 
function all_app_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_all_app = $("#tab-all-app");
		tab_all_app.load("/apps/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-all-app
			$("#tab-all-app .snippet-app-info .rating-score").each(function(){
				var app_id = "#tab-all-app .snippet-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			$("#tab-all-app .full-app-info .rating-score").each(function(){
				var app_id = "#tab-all-app .full-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			
			//load lai su kien hover cho app
			hoverApp();
			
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

			 if($cuoi > $trangCuoi){
			 	$dau =  $trangCuoi - $cuoi + $dau;
			 	$cuoi = $trangCuoi;
			 }
			 
			 if($dau < 1){
			 	$cuoi = $cuoi + 1 - $dau;
			 	$dau = 1;
			 }
			 
			  if($dau < 1){
			 	$dau = 1;
			 }
			 
			 if($cuoi > $trangCuoi){
			 	$cuoi = $trangCuoi;
			 }
			 
			 
			 if($giua >= $soTrangHienThi){
			 	$('.all-previous').before('<a class="all-app-page-1" href="?page_all=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.all-last').remove();
			 }
			 
			 
			 $('.all-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.all-change-paging').append('<a class="all-app-page-'+ $i +'" href="?page_all='+ $i +'">' + $i + '</a>');
			 }
			 
			
			//load lai su kien phan trang
			$( ".all-page-link a" ).each(function( index ) {
				$(this).click(all_app_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".all-app-page-"+page).addClass("selected");
		});
		return false;
		
	}
function new_app_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_new_app = $("#tab-new-app");
		tab_new_app.load("/apps/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-new-app
			$("#tab-new-app .snippet-app-info .rating-score").each(function(){
				var app_id = "#tab-new-app .snippet-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			$("#tab-new-app .full-app-info .rating-score").each(function(){
				var app_id = "#tab-new-app .full-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			
			//load lai su kien hover cho app
			hoverApp();
			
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
			 
			 if($cuoi > $trangCuoi){
			 	$dau =  $trangCuoi - $cuoi + $dau;
			 	$cuoi = $trangCuoi;
			 }
			 
			 if($dau < 1){
			 	$cuoi = $cuoi + 1 - $dau;
			 	$dau = 1;
			 }

			 if($dau < 1){
			 	$dau = 1;
			 }
			 
			 if($cuoi > $trangCuoi){
			 	$cuoi = $trangCuoi;
			 }

			 if($giua >= $soTrangHienThi){
			 	$('.new-previous').before('<a class="new-app-page-1" href="?page_new=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.new-last').remove();
			 }
			 
			 
			 $('.new-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.new-change-paging').append('<a class="new-app-page-'+ $i +'" href="?page_new='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".new-page-link a" ).each(function( index ) {
				$(this).click(new_app_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".new-app-page-"+page).addClass("selected");
		});
		return false;
		
	}
function download_app_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_download_app = $("#tab-download-app");
		tab_download_app.load("/apps/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-download-app
			$("#tab-download-app .snippet-app-info .rating-score").each(function(){
				var app_id = "#tab-download-app .snippet-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			$("#tab-download-app .full-app-info .rating-score").each(function(){
				var app_id = "#tab-download-app .full-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			
			//load lai su kien hover cho app
			hoverApp();
			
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
			 	$('.download-previous').before('<a class="download-app-page-1" href="?page_download=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.download-last').remove();
			 }
			 
			 
			 $('.download-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.download-change-paging').append('<a class="download-app-page-'+ $i +'" href="?page_download='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".download-page-link a" ).each(function( index ) {
				$(this).click(download_app_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".download-app-page-"+page).addClass("selected");
		});
		return false;
		
	}
function hot_app_page_link_click(){

		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_hot_app = $("#tab-hot-app");
		tab_hot_app.load("/apps/" + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-hot-app
			$("#tab-hot-app .snippet-app-info .rating-score").each(function(){
				var app_id = "#tab-hot-app .snippet-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			$("#tab-hot-app .full-app-info .rating-score").each(function(){
				var app_id = "#tab-hot-app .full-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			
			//load lai su kien hover cho app
			hoverApp();
			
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
			 	$('.hot-previous').before('<a class="hot-app-page-1" href="?page_hot=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.hot-last').remove();
			 }
			 
			 
			 $('.hot-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.hot-change-paging').append('<a class="hot-app-page-'+ $i +'" href="?page_hot='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".hot-page-link a" ).each(function( index ) {
				$(this).click(hot_app_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".hot-app-page-"+page).addClass("selected");
		});
		return false;
		
	}

function category_all_app_paging(){
	$( ".all-page-link a" ).each(function( index ) {
		$(this).click(category_all_app_page_link_click);
	});
	$(".all-app-page-1").addClass("selected");
 }
 function category_new_app_paging(){
	$( ".new-page-link a" ).each(function( index ) {
		$(this).click(category_new_app_page_link_click);
	});
	$(".new-app-page-1").addClass("selected");
 } 
 function category_download_app_paging(){
	$( ".download-page-link a" ).each(function( index ) {
		$(this).click(category_download_app_page_link_click);
	});
	$(".download-app-page-1").addClass("selected");
 }
 function category_hot_app_paging(){
	$( ".hot-page-link a" ).each(function( index ) {
		$(this).click(category_hot_app_page_link_click);
	});
	$(".hot-app-page-1").addClass("selected");
 }

function category_all_app_page_link_click(){
		
		var categoryId = $(".active_category").attr("id");
		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_all_app = $("#tab-all-app");
		tab_all_app.load("/get_apps_by_category/"+ categoryId + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-all-app
			$("#tab-all-app .snippet-app-info .rating-score").each(function(){
				var app_id = "#tab-all-app .snippet-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			$("#tab-all-app .full-app-info .rating-score").each(function(){
				var app_id = "#tab-all-app .full-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			
			//load lai su kien hover cho app
			hoverApp();
			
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
			 	$('.all-previous').before('<a class="all-app-page-1" href="?page_all=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.all-last').remove();
			 }
			 
			 
			 $('.all-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.all-change-paging').append('<a class="all-app-page-'+ $i +'" href="?page_all='+ $i +'">' + $i + '</a>');
			 }
			 
			
			//load lai su kien phan trang cho cac nut
			$( ".all-page-link a" ).each(function( index ) {
				$(this).click(category_all_app_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".all-app-page-"+page).addClass("selected");
		});
		return false;	
	}
function category_new_app_page_link_click(){
		
		var categoryId = $(".active_category").attr("id");
		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_new_app = $("#tab-new-app");
		tab_new_app.load("/get_apps_by_category/"+ categoryId + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-new-app
			$("#tab-new-app .snippet-app-info .rating-score").each(function(){
				var app_id = "#tab-new-app .snippet-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			$("#tab-new-app .full-app-info .rating-score").each(function(){
				var app_id = "#tab-new-app .full-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			
			//load lai su kien hover cho app
			hoverApp();
			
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
			 	$('.new-previous').before('<a class="new-app-page-1" href="?page_new=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.new-last').remove();
			 }
			 
			 
			 $('.new-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.new-change-paging').append('<a class="new-app-page-'+ $i +'" href="?page_new='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".new-page-link a" ).each(function( index ) {
				$(this).click(category_new_app_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".new-app-page-"+page).addClass("selected");
		});
		return false;	
	}
function category_download_app_page_link_click(){
		
		var categoryId = $(".active_category").attr("id");
		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_download_app = $("#tab-download-app");
		tab_download_app.load("/get_apps_by_category/"+ categoryId + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-download-app
			$("#tab-download-app .snippet-app-info .rating-score").each(function(){
				var app_id = "#tab-download-app .snippet-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			$("#tab-download-app .full-app-info .rating-score").each(function(){
				var app_id = "#tab-download-app .full-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			
			//load lai su kien hover cho app
			hoverApp();
			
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
			 	$('.download-previous').before('<a class="download-app-page-1" href="?page_download=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.download-last').remove();
			 }
			 
			 
			 $('.download-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.download-change-paging').append('<a class="download-app-page-'+ $i +'" href="?page_download='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".download-page-link a" ).each(function( index ) {
				$(this).click(category_download_app_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".download-app-page-"+page).addClass("selected");
		});
		return false;	
	}
function category_hot_app_page_link_click(){
		
		var categoryId = $(".active_category").attr("id");
		var page = $(this).html();
		var link = $(this).attr("href");
		
		var tab_hot_app = $("#tab-hot-app");
		tab_hot_app.load("/get_apps_by_category/"+ categoryId + link + "&ajax=yes" , null, function(){
			
			//load lai rating score cho tab-hot-app
			$("#tab-hot-app .snippet-app-info .rating-score").each(function(){
				var app_id = "#tab-hot-app .snippet-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			$("#tab-hot-app .full-app-info .rating-score").each(function(){
				var app_id = "#tab-hot-app .full-app-info #app" + $(this).find(".app_id").val();
				var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
				loadRating(app_id, avgScore, true);
			});
			
			//load lai su kien hover cho app
			hoverApp();
			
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
			 	$('.hot-previous').before('<a class="hot-app-page-1" href="?page_hot=1">' + "Trang đầu" + '</a>');
			 }
			 if($giua >= ($trangCuoi - $bien)){
			 	$('.hot-last').remove();
			 }
			 
			 
			 $('.hot-change-paging').html('');
			 for($i = $dau; $i <= $cuoi; $i++){
			 	$('.hot-change-paging').append('<a class="hot-app-page-'+ $i +'" href="?page_hot='+ $i +'">' + $i + '</a>');
			 }
			
			//load lai su kien phan trang
			$( ".hot-page-link a" ).each(function( index ) {
				$(this).click(category_hot_app_page_link_click);
				$(this).removeClass("selected");
			});
			
			$(".hot-app-page-"+page).addClass("selected");
		});
		return false;	
	}