// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.
import { expect } from 'chai';

import { SectionList } from '@lumino/datagrid';

function expectGeometry(list: SectionList, sizes: number[]): void {
  expect(list.count).to.equal(sizes.length);
  let offset = 0;
  sizes.forEach((size, index) => {
    expect(list.sizeOf(index)).to.equal(size);
    expect(list.offsetOf(index)).to.equal(offset);
    expect(list.indexOf(offset)).to.equal(index);
    offset += size;
    expect(list.extentOf(index)).to.equal(offset - 1);
    expect(list.indexOf(offset - 1)).to.equal(index);
  });
  expect(list.length).to.equal(offset);
  expect(list.indexOf(offset)).to.equal(-1);
}

describe('@lumino/datagrid', () => {
  describe('SectionList', () => {
    let list: SectionList;

    beforeEach(() => {
      list = new SectionList({ defaultSize: 10 });
      list.insert(0, 5);
      list.resize(1, 25);
      list.resize(3, 6);
    });

    it('should preserve resized sections when moving a block in either direction', () => {
      list.move(1, 2, 3);
      expectGeometry(list, [10, 6, 10, 25, 10]);
      list.move(3, 2, 1);
      expectGeometry(list, [10, 25, 10, 6, 10]);
    });

    it('should update offsets after inserting and removing sections', () => {
      list.insert(1, 2);
      expectGeometry(list, [10, 10, 10, 25, 10, 6, 10]);
      list.remove(2, 3);
      expectGeometry(list, [10, 10, 6, 10]);
    });

    it('should apply a new default size only to unmodified sections', () => {
      list.defaultSize = 12;
      expectGeometry(list, [12, 25, 12, 6, 12]);
      list.reset();
      expectGeometry(list, [12, 12, 12, 12, 12]);
    });
  });
});
