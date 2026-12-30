-- Removes the Asics sample brand and its two sample shoes (the store uses Puma instead). Safe to run twice.
delete from products where slug in ('asics-gel-kayano-14', 'asics-gel-1130');
delete from brands where lower(name) = 'asics';
