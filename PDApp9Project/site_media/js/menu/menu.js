
$(document).ready(function(){
	var m_id = $.url().param("m_id");
	setActiveMenu(m_id);
})

function getMenuPage(href){
	window.location.href = href;	
    return false;
}

function setActiveMenu(m_id){
	
	$("#nav a").each(function(){
		$(this).removeClass("selected");
	});
	$("#nav #" + m_id).addClass("selected");
	$("#m-id-to-search").val(m_id);
	if(m_id=="m-apps" || m_id=="m-ebook" || m_id=="m-comic")
		$("#searchInput").attr("action", "/search/?m_id=" + m_id);
}