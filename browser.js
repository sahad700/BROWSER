
function loadUrl() {
    let url = document.getElementById('urlInput').value;
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'http://' + url;
    }
    document.getElementById('contentFrame').src = url;
}
