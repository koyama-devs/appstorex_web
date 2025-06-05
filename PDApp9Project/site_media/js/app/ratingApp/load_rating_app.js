$(document).ready(function(){
	$(".snippet-app-info .rating-score").each(function(){
		var app_id = ".snippet-app-info #app" + $(this).find(".app_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(app_id, avgScore, true);
	});
	$(".full-app-info .rating-score").each(function(){
		var app_id = ".full-app-info #app" + $(this).find(".app_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(app_id, avgScore, true);
	});
});