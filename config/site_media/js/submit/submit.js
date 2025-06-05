$(document).ready(function(){
	$("#app-save-form").submit(submit_app);
	$("#ebook-save-form").submit(submit_ebook);
	$("#comic-save-form").submit(submit_comic);
});

function submit_app(){
	var error = false;
	
	var name = $("#id_name").val();
	var link = $("#id_link").val();
	var version = $("#id_newest_version").val();
	var capicity = $("#id_capicity").val();
	var os = $("#id_os").val();

	if(name == ""){
		$("#id_name").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#id_name").css({"background": "#fff", "border" : "none"});
	}
	
	if(link == ""){
		$("#id_link").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#id_link").css({"background": "#fff", "border" : "none"});
	}
	
	if(version == ""){
		$("#id_newest_version").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#id_newest_version").css({"background": "#fff", "border" : "none"});
	}
	
	if(capicity == ""){
		$("#id_capicity").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#id_capicity").css({"background": "#fff", "border" : "none"});
	}
	
	if(os == null){
		$("#id_os").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#id_os").css({"background": "#fff", "border" : "none"});
	}
	
	if(error){
		$('#app-save-form').after("<span class='error' style='position: fixed; left: 1100px; top: 100px; width: 200px !important;'>Hãy điền tất cả các trường bắt buộc (*)</span>");
		return false;
	}

    $('#app-save-form').ajaxSubmit({
    	url: "/save_app/?ajax=yes",
        type: "POST",
        success: function(data) {
        	$("#submit-apps").html(data);
        	$(".edit").click(app_edit);
        }
    });  
    
	return false;
}

function submit_ebook(){
	var error = false;
	
	var name = $("#ebook-save-form #id_name").val();
	var link = $("#ebook-save-form #id_link").val();
	var author = $("#ebook-save-form #id_author").val();
	var episode = $("#ebook-save-form #id_newest_episode").val();
	var capicity = $("#ebook-save-form #id_capicity").val();

	if(name == ""){
		$("#ebook-save-form #id_name").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#ebook-save-form #id_name").css({"background": "#fff", "border" : "none"});
	}
	
	if(link == ""){
		$("#ebook-save-form #id_link").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#ebook-save-form #id_link").css({"background": "#fff", "border" : "none"});
	}
	
	if(author == ""){
		$("#ebook-save-form #id_author").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#ebook-save-form #id_author").css({"background": "#fff", "border" : "none"});
	}
	
	if(episode == ""){
		$("#ebook-save-form #id_newest_episode").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#ebook-save-form #id_newest_episode").css({"background": "#fff", "border" : "none"});
	}
	
	if(capicity == ""){
		$("#ebook-save-form #id_capicity").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#ebook-save-form #id_capicity").css({"background": "#fff", "border" : "none"});
	}
	
	if(error){
		$('#ebook-save-form').after("<span class='error' style='position: fixed; left: 1100px; top: 100px; width: 200px !important;'>Hãy điền tất cả các trường bắt buộc (*)</span>");
		return false;
	}

    $('#ebook-save-form').ajaxSubmit({
    	url: "/save_ebook/?ajax=yes",
        type: "POST",
        success: function(data) {
        	$("#submit-ebooks").html(data);
        	$(".edit").click(ebook_edit);
        }
    });  
    
	return false;
}

function submit_comic(){
		var error = false;
	
	var name = $("#comic-save-form #id_name").val();
	var link = $("#comic-save-form #id_link").val();
	var author = $("#comic-save-form #id_author").val();
	var episode = $("#comic-save-form #id_newest_episode").val();
	var capicity = $("#comic-save-form #id_capicity").val();

	if(name == ""){
		$("#comic-save-form #id_name").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#comic-save-form #id_name").css({"background": "#fff", "border" : "none"});
	}
	
	if(link == ""){
		$("#comic-save-form #id_link").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#comic-save-form #id_link").css({"background": "#fff", "border" : "none"});
	}
	
	if(author == ""){
		$("#comic-save-form #id_author").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#comic-save-form #id_author").css({"background": "#fff", "border" : "none"});
	}
	
	if(episode == ""){
		$("#comic-save-form #id_newest_episode").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#comic-save-form #id_newest_episode").css({"background": "#fff", "border" : "none"});
	}
	
	if(capicity == ""){
		$("#comic-save-form #id_capicity").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#comic-save-form #id_capicity").css({"background": "#fff", "border" : "none"});
	}
	
	if(error){
		$('#comic-save-form').after("<span class='error' style='position: fixed; left: 1100px; top: 100px; width: 200px !important;'>Hãy điền tất cả các trường bắt buộc (*)</span>");
		return false;
	}

    $('#comic-save-form').ajaxSubmit({
    	url: "/save_comic/?ajax=yes",
        type: "POST",
        success: function(data) {
        	$("#submit-comics").html(data);
        	$(".edit").click(comic_edit);
        }
    });  
    
	return false;
}


function app_edit(){
	var app_id = $(".app_id").val();
	var tab = $("#submit-apps");
	tab.load("/save_app/?ajax=yes" + "&app_id=" + app_id, null, function(){
		$("#app-save-form").submit(app_save);
		$("#submit-app").val("Lưu");
	});
	return false;
}

function app_save(app_id){
	
	var error = false;
	
	var name = $("#id_name").val();
	var link = $("#id_link").val();
	var version = $("#id_newest_version").val();
	var capicity = $("#id_capicity").val();
	var os = $("#id_os").val();

	if(name == ""){
		$("#id_name").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#id_name").css({"background": "#fff", "border" : "none"});
	}
	
	if(link == ""){
		$("#id_link").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#id_link").css({"background": "#fff", "border" : "none"});
	}
	
	if(version == ""){
		$("#id_newest_version").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#id_newest_version").css({"background": "#fff", "border" : "none"});
	}
	
	if(capicity == ""){
		$("#id_capicity").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#id_capicity").css({"background": "#fff", "border" : "none"});
	}
	
	if(os == null){
		$("#id_os").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#id_os").css({"background": "#fff", "border" : "none"});
	}
	
	if(error){
		$('#app-save-form').after("<span class='error' style='position: fixed; left: 1100px; top: 100px; width: 200px !important;'>Hãy điền tất cả các trường bắt buộc (*)</span>");
		return false;
	}

	var app_id = $("#app_id").val();
	
    $('#app-save-form').ajaxSubmit({
    	url: "/save_app/?ajax=yes&app_id=" + app_id,
        type: "POST",
        success: function(data) {
        	$("#submit-apps").html(data);
        	$(".edit").click(app_edit);
        }
    });  
    
	return false;
}

function ebook_edit(){
	var ebook_id = $(".ebook_id").val();
	var tab = $("#submit-ebooks");
	tab.load("/save_ebook/?ajax=yes" + "&ebook_id=" + ebook_id, null, function(){
		$("#ebook-save-form").submit(ebook_save);
		$("#submit-ebook").val("Lưu");
	});
	return false;
}

function comic_edit(){
	var comic_id = $(".comic_id").val();
	var tab = $("#submit-comics");
	tab.load("/save_comic/?ajax=yes" + "&comic_id=" + comic_id, null, function(){
		$("#comic-save-form").submit(comic_save);
		$("#submit-comic").val("Lưu");
	});
	return false;
}

function ebook_save(ebook_id){

	var error = false;
	
	var name = $("#ebook-save-form #id_name").val();
	var link = $("#ebook-save-form #id_link").val();
	var author = $("#ebook-save-form #id_author").val();
	var episode = $("#ebook-save-form #id_newest_episode").val();
	var capicity = $("#ebook-save-form #id_capicity").val();

	if(name == ""){
		$("#ebook-save-form #id_name").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#ebook-save-form #id_name").css({"background": "#fff", "border" : "none"});
	}
	
	if(link == ""){
		$("#ebook-save-form #id_link").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#ebook-save-form #id_link").css({"background": "#fff", "border" : "none"});
	}
	
	if(author == ""){
		$("#ebook-save-form #id_author").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#ebook-save-form #id_author").css({"background": "#fff", "border" : "none"});
	}
	
	if(episode == ""){
		$("#ebook-save-form #id_newest_episode").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#ebook-save-form #id_newest_episode").css({"background": "#fff", "border" : "none"});
	}
	
	if(capicity == ""){
		$("#ebook-save-form #id_capicity").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#ebook-save-form #id_capicity").css({"background": "#fff", "border" : "none"});
	}
	
	if(error){
		$('#ebook-save-form').after("<span class='error' style='position: fixed; left: 1100px; top: 100px; width: 200px !important;'>Hãy điền tất cả các trường bắt buộc (*)</span>");
		return false;
	}

	var ebook_id = $("#ebook_id").val();
    $('#ebook-save-form').ajaxSubmit({
    	url: "/save_ebook/?ajax=yes&ebook_id=" + ebook_id,
        type: "POST",
        success: function(data) {
        	$("#submit-ebooks").html(data);
        	$(".edit").click(ebook_edit);
        }
    });  
    
	return false;
}

function comic_save(comic_id){

	var error = false;
	
	var name = $("#comic-save-form #id_name").val();
	var link = $("#comic-save-form #id_link").val();
	var author = $("#comic-save-form #id_author").val();
	var episode = $("#comic-save-form #id_newest_episode").val();
	var capicity = $("#comic-save-form #id_capicity").val();

	if(name == ""){
		$("#comic-save-form #id_name").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#comic-save-form #id_name").css({"background": "#fff", "border" : "none"});
	}
	
	if(link == ""){
		$("#comic-save-form #id_link").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#comic-save-form #id_link").css({"background": "#fff", "border" : "none"});
	}
	
	if(author == ""){
		$("#comic-save-form #id_author").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#comic-save-form #id_author").css({"background": "#fff", "border" : "none"});
	}
	
	if(episode == ""){
		$("#comic-save-form #id_newest_episode").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#comic-save-form #id_newest_episode").css({"background": "#fff", "border" : "none"});
	}
	
	if(capicity == ""){
		$("#comic-save-form #id_capicity").css({"background": "#FBE3E4", "border" : "1px solid #FF0000"});
		error = true;
	}else{
		$("#comic-save-form #id_capicity").css({"background": "#fff", "border" : "none"});
	}
	
	if(error){
		$('#comic-save-form').after("<span class='error' style='position: fixed; left: 1100px; top: 100px; width: 200px !important;'>Hãy điền tất cả các trường bắt buộc (*)</span>");
		return false;
	}

	var comic_id = $("#comic_id").val();
    $('#comic-save-form').ajaxSubmit({
    	url: "/save_comic/?ajax=yes&comic_id=" + comic_id,
        type: "POST",
        success: function(data) {
        	$("#submit-comics").html(data);
        	$(".edit").click(comic_edit);
        }
    });  
    
	return false;
}

function addNewApp(){
	$.ajax({
    	url: "/get_app_save_form/",
        type: "POST",
        data: 'csrfmiddlewaretoken=' + $('input[name=csrfmiddlewaretoken]').val(),
        success: function(data) {
        	$("#submit-apps").html(data);
        	$("#app-save-form").submit(submit_app);
        }
    });  
    
	return false;
}

function addNewEbook(){
	$.ajax({
    	url: "/get_ebook_save_form/",
        type: "POST",
        data: 'csrfmiddlewaretoken=' + $('input[name=csrfmiddlewaretoken]').val(),
        success: function(data) {
        	$("#submit-ebooks").html(data);
        	$("#ebook-save-form").submit(submit_ebook);
        }
    });  
    
	return false;
}

function addNewComic(){
	$.ajax({
    	url: "/get_comic_save_form/",
        type: "POST",
        data: 'csrfmiddlewaretoken=' + $('input[name=csrfmiddlewaretoken]').val(),
        success: function(data) {
        	$("#submit-comics").html(data);
        	$("#comic-save-form").submit(submit_comic);
        }
    });  
    
	return false;
}