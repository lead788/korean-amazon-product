'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	getAmazonProduct: { path: "/rest/amazon_product", method: "POST" },
};

/** 아마존 상품 정보 조회 */
function getAmazonProduct(input, options) {
	return request(OPS.getAmazonProduct, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		getAmazonProduct: bind(getAmazonProduct),
	};
}

module.exports = getAmazonProduct;
module.exports.default = getAmazonProduct;
Object.assign(module.exports, { getAmazonProduct, createClient, ApickError });
