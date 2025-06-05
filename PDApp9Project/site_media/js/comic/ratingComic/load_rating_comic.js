$(document).ready(function(){
	$(".snippet-comic-info .rating-score").each(function(){
		var comic_id = ".snippet-comic-info #comic" + $(this).find(".comic_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(comic_id, avgScore, true);
	});
	$(".full-comic-info .rating-score").each(function(){
		var comic_id = ".full-comic-info #comic" + $(this).find(".comic_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(comic_id, avgScore, true);
	});
});