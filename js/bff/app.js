// ------------- Main App Loader -----------------
// This is like a stripped down MVC framework,
// only with M and the C :-). Just a V (for view).
// To view a page go to http://localhost:8080/url/of/this/app/#/Filename.html
// Remember the URL is relative to index.html
// ------------- Main App Loader -----------------

var bff = {};


$(document).ready(function() {

    //bff is our global object for BFF (is that redundant?)

    // Load a default page specified in
    // <div class="bff-view" data-start-page="StartPage.html"></div>
    bff.startPage = $('.bff-view').data('start-page');
    if (!bff.startPage) {
      bff.startPage = 'app.html';
    }

    var hashChanged = function() {


        var randomString = parseInt(Math.random(1) * 100);

        $('.page-load').hide();
        $('.page-load.page-busy').slideDown(300);

        //If the hash is empty, then load the start page.
        var hashUrl = window.location.hash ? window.location.hash.substr(2) + '?' + randomString : bff.startPage;

        //Load the view into the page
        $.get(hashUrl, function(hashUrlData) {
          $('.bff-view').html(hashUrlData).trigger('pageRenderComplete');
          $('.page-load.page-busy').slideUp(300);
        }).fail(function() {
          $('.page-load.page-busy').slideUp(300);
          $('.page-load.page-error').slideDown(300);
        });


        //Once the view has loaded
        //perform any additional functions
        $('.bff-view').on('pageRenderComplete', function(event) {

            //Populate the <title> tag
            window.document.title = $('.bff-view').find('title').text();
            jQuery('html,body').animate({scrollTop:0}, 0);

            //Load any include files in the view ...
            $('.bff-include').each(function() {
                var that = this;
                var srcUrl = $(that).data('src');
                var srcEvent = $(that).data('event');

              // ... and trigger a custom Event so the view can listen and make any updates
                $.get(srcUrl, function(srcData) {
                    $(that).html(srcData).trigger(srcEvent);
                });
            });
        });
    };


    $(window).on('hashchange', function() {
        hashChanged();
    });

    hashChanged();
});