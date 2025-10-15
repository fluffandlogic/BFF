Barebones Functional Framework (BFF)
===

Creating HTML wireframes is a pain if you're not a developer. What's a designer to do? Enter BFF. BFF is a barebones wireframing framework built on the concept of Model-View-Controller (MVC), but without the M and the C. Just the V.

BFF is a single page app that uses jQuery and AJAX to load partials (pages without all the HTML tags) into a single common `index.html`. The `index.html` contains all the common code, such as JavaScript and site wide CSS.

The view contains everything the page needs, including styles and JavaScript. The views are loaded dynamically into the page.

`index.html` loads an initial page `app.html`, specified in `app.js`.

This is a barebones MVC framework. There are no models, controllers, routes, event handlers, etc. To load a view, simply use the filename of the view.

# Setup
1. Install node. (Windows users: restart your computer.)
2. Install Ruby.
3. Open a command prompt/Terminal and run the following commands:
```
npm install grunt-cli -g
npm install bower -g
```
4. **(Optional)** If you want to use Sass and Compass, do the following:
```
gem install sass
```

5. Open a command prompt/Terminal to the repo subfolder. Run the following command:
```
bower install
npm install
```

# Running the App
1. When the installation is complete, type in the following:
```
node server.js
```
2. Open another Termina/Command window and type the following:
```
grunt watch
```


# Viewing pages
- To view your website, go to http://localhost:9900/ to load the default page.
- To go to a specific page, go to http://localhost:9900/#/Name_of_file.html
- Remember, the URL is relative to `index.html`! e.g. 
```
<a href="#/include/custom/component/crazy.html">This page is at include/component</a>
```


# Adding pages
Put all the common HTML into `index.html`
Create your other files as normal.
When linking to another page, use the following format:
```
<a href="#/Name_of_file.html">
```

# Adding common components
If there's a section of code or component that will be used in multiple pages, put it in a separate file and insert it into your page as follows:
```
<div class="bff-include" data-src="url-to-component" data-event="componentLoaded"></div>
```

data-event is a custom event that is fired when the component is rendered into the HTML. To act on the event use jQuery's bind function as follows:
``` 
$('.bff-include').on('componentLoaded', function() {
    // Do something
});
```