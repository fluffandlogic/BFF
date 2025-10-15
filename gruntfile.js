module.exports = function(grunt) {
  'use strict';

  require('matchdep').filterDev('grunt-*').forEach(grunt.loadNpmTasks);

  grunt.initConfig({

    pkg: grunt.file.readJSON('package.json'),

    sass: {
      build: {
        options: {
          style: 'nested',
          sourcemap: true,
        },
        files: {
          'css/main.css'    : 'css//sass/main.scss'
        }
      }
    },
    watch: {
      options: {
        livereload: true
      },
      html: {
        files: [
                'app/**/*.*',
                'ng-app/**/*.*',
                'fonts/**/*.*',
                'js/**/*.*',
                'images/**/*.*'
                ]
      },
      css: {
        files: ['css/sass/**/*.scss'],
        tasks: ['compile']
      }
    },
  });


  grunt.registerTask('compile', ['sass']);
};
