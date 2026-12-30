'use strict';

$(function () {
  $('#member-search').select2({
    ajax: {
      url: '/members/search/',
      data: function (params) {
        return {
          search: params.term,
          filter: $('#source-search').val(),
          page: params.page
        };
      },
      delay: 250
    },
    placeholder: 'Search by username and member name',
    theme: 'bootstrap'
  });

  $('#member-search').on('select2:select', function (e) {
    location.href = e.params.data.url;
  });

  var $sourceSearch = $('#source-search').select2({
    placeholder: 'Filter by activity',
    allowClear: true
  });

  function applyFilter(value) {
    var url = new URL($sourceSearch.attr('data-list-url'), window.location.href);
    url.search = window.location.search;
    url.searchParams.delete('page');
    if (value) {
      url.searchParams.set('filter', value);
    } else {
      url.searchParams.delete('filter');
    }
    window.location.href = url.href;
  }

  $sourceSearch.on('select2:select', function () {
    applyFilter($sourceSearch.val());
  });

  $sourceSearch.on('select2:unselecting', function (e) {
    // prevent the select2 dropdown from popping up
    e.preventDefault();

    applyFilter('');
  });
});
