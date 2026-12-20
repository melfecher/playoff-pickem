// Each pool's Apps Script web app URL: in Apps Script, Deploy > Manage deployments, copy the Web app URL (ends in /exec).
// Pick a pool with ?pool= in the address, e.g. https://<username>.github.io/playoff-pickem/?pool=nhl
// With no ?pool= the page uses the first one filled in. Leave the others ''.
window.PICKEM_POOLS = {
  nfl: 'https://script.google.com/macros/s/AKfycbxZHxK6pZp86pD9v7PQKmJi55Y23sEeb5WQijsx2Gb-52SL41QUC8EM7BPJTWXiKVyv/exec',
  nhl: 'https://script.google.com/macros/s/AKfycbxcQk-gzKSmXF1BXNsS6gLY4gfkXwgSAOUtuu-Oj4vb29sWG33XSNFKKK4iFFn4Tx47/exec',
  mlb: 'https://script.google.com/macros/s/AKfycbzWT3tA507Mkt2Xu8JmHSXm3FveWHs4V2dkloPuKDCaSN8UoSevxY8-LHRALts4Gzlq/exec',
};
