import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizePage, paginate } from "../src/lib/pagination.ts";
test("page normalization rejects malformed and empty input",()=>{for(const input of [undefined,"2abc","-1","0","NaN",NaN,Infinity,1.5])assert.equal(normalizePage(input,3),1);assert.equal(normalizePage("9",3),3);assert.equal(normalizePage("2",0),1);});
test("pagination slices and reports boundaries",()=>{const result=paginate([1,2,3],{page:2,pageSize:2});assert.deepEqual(result.items,[3]);assert.equal(result.pagination.hasPreviousPage,true);assert.equal(result.pagination.hasNextPage,false);});
