$(document).ready(function(){
	$(".snippet-ebook-info .rating-score").each(function(){
		var ebook_id = ".snippet-ebook-info #ebook" + $(this).find(".ebook_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(ebook_id, avgScore, true);
	});
	$(".full-ebook-info .rating-score").each(function(){
		var ebook_id = ".full-ebook-info #ebook" + $(this).find(".ebook_id").val();
		var avgScore = parseFloat($(this).find('.avgScore').val().replace(",", "."));
		loadRating(ebook_id, avgScore, true);
	});
});