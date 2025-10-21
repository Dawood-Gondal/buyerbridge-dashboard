import { createImageLayer, createTextLayer, LayeredDesignerFake } from './util';

describe('card resize triggers layer resize', () => {
  it('cannot resize image layers when the card changes only one dimension (width)', () => {
    const fixedCardWidth = 4;

    const layeredDesignerFake = new LayeredDesignerFake();

    const imageLayer = layeredDesignerFake
      .setLayer(createImageLayer())
      .selectCard({
        width: fixedCardWidth,
        height: 4,
      })
      .setLayerDimension({
        width: 1,
        height: 1,
      })
      .selectCard({
        width: fixedCardWidth,
        height: 23,
      })
      .getLayer();

    expect(imageLayer.dimensions.width).toBe(1);
    expect(imageLayer.dimensions.height).toBe(1);
  });

  it('cannot resize image layers when the card changes only one dimension (height)', () => {
    const fixedCardHeight = 23;
    const layeredDesignerFake = new LayeredDesignerFake();

    const imageLayer = layeredDesignerFake
      .setLayer(createImageLayer())
      .selectCard({
        width: 4,
        height: fixedCardHeight,
      })
      .setLayerDimension({
        width: 2,
        height: 3,
      })
      .selectCard({
        width: 8,
        height: fixedCardHeight,
      })
      .getLayer();

    expect(imageLayer.dimensions.width).toBe(2);
    expect(imageLayer.dimensions.height).toBe(3);
  });

  it('has to resize image layers using the lesser change (width)', () => {
    const layeredDesignerFake = new LayeredDesignerFake();

    const imageLayer = layeredDesignerFake
      .setLayer(createImageLayer())
      .selectCard({
        width: 4,
        height: 4,
      })
      .setLayerDimension(
        {
          width: 1,
          height: 1,
        },
        { hasToOverWriteBase: true }
      )
      .selectCard({
        width: 8,
        height: 23,
      })
      .getLayer();

    expect(imageLayer.dimensions.width).toBe(2);
    expect(imageLayer.dimensions.height).toBe(2);
  });

  it('cannot resize when a layer size is locked', () => {
    const layeredDesignerFake = new LayeredDesignerFake();

    const imageLayer = layeredDesignerFake
      .setLayer(createImageLayer())
      .selectCard({
        width: 4,
        height: 4,
      })
      .setLayerDimension({
        width: 1,
        height: 1,
      })
      .lockLayerSize()
      .selectCard({
        width: 8,
        height: 23,
      })
      .getLayer();

    expect(imageLayer.dimensions.width).toBe(1);
    expect(imageLayer.dimensions.height).toBe(1);
  });

  it('has to resize image layers using the lesser change (height)', () => {
    const layeredDesignerFake = new LayeredDesignerFake();

    const imageLayer = layeredDesignerFake
      .setLayer(createImageLayer())
      .selectCard({
        width: 4,
        height: 4,
      })
      .setLayerDimension(
        {
          width: 2,
          height: 3,
        },
        { hasToOverWriteBase: true }
      )
      .selectCard({
        width: 9,
        height: 5,
      })
      .getLayer();

    expect(imageLayer.dimensions.width).toBe(2.5);
    expect(imageLayer.dimensions.height).toBe(3.75);
  });

  it('cannot resize text layers', () => {
    const layeredDesignerFake = new LayeredDesignerFake();

    const textLayer = layeredDesignerFake
      .setLayer(createTextLayer())
      .selectCard({
        width: 4,
        height: 4,
      })
      .setLayerDimension({
        width: 1,
        height: 1,
      })
      .selectCard({
        width: 8,
        height: 23,
      })
      .getLayer();

    expect(textLayer.dimensions.width).toBe(1);
    expect(textLayer.dimensions.height).toBe(1);
  });

  it('has to resize properly for consecutive card resizes between two cards', () => {
    const layeredDesignerFake = new LayeredDesignerFake();

    let imageLayer = layeredDesignerFake
      .setLayer(createImageLayer())
      .selectCard({
        width: 1080,
        height: 1080,
      })
      .setLayerDimension(
        {
          width: 2,
          height: 3,
        },
        {
          hasToOverWriteBase: true,
        }
      )
      // resize by width ratio
      .selectCard({
        width: 1000,
        height: 1300,
      })
      .getLayer();

    expect(imageLayer.dimensions.width).not.toBe(2);
    expect(imageLayer.dimensions.height).not.toBe(3);

    imageLayer = layeredDesignerFake
      .selectCard({
        width: 1080,
        height: 1080,
      })
      .getLayer();

    expect(imageLayer.dimensions.width).toBe(2);
    expect(imageLayer.dimensions.height).toBe(3);
  });

  it('has to resize properly for consecutive card resizes between three cards', () => {
    const layeredDesignerFake = new LayeredDesignerFake();

    let imageLayer = layeredDesignerFake
      .setLayer(createImageLayer())
      .selectCard({
        width: 1080,
        height: 1080,
      })
      .setLayerDimension(
        {
          width: 2,
          height: 3,
        },
        {
          hasToOverWriteBase: true,
        }
      )
      // resize by width ratio
      .selectCard({
        width: 1000,
        height: 1300,
      })
      .getLayer();

    expect(imageLayer.dimensions.width).not.toBe(2);
    expect(imageLayer.dimensions.height).not.toBe(3);

    // resize by height ratio
    imageLayer = layeredDesignerFake
      .selectCard({
        width: 1500,
        height: 1200,
      })
      .getLayer();

    expect(imageLayer.dimensions.width).toBeCloseTo(2.22);
    expect(imageLayer.dimensions.height).toBeCloseTo(3.33);

    imageLayer = layeredDesignerFake
      .selectCard({
        width: 1080,
        height: 1080,
      })
      .getLayer();

    expect(imageLayer.dimensions.width).toBe(2);
    expect(imageLayer.dimensions.height).toBe(3);
  });

  // TODO: skipped for now, we have to rewrite this and its expectation when we implement the new scope for resize
  it.skip('has to resize properly for consecutive card resizes with two cards + user resize', () => {
    const layeredDesignerFake = new LayeredDesignerFake();

    let imageLayer = layeredDesignerFake
      .setLayer(createImageLayer())
      .selectCard({
        width: 100,
        height: 200,
      })
      .setLayerDimension(
        {
          width: 2,
          height: 3,
        },
        {
          hasToOverWriteBase: true,
        }
      )
      .selectCard({
        width: 200,
        height: 400,
      })
      .resizeLayerAsUserAction({
        width: 10,
        height: 15,
      })
      .getLayer();

    expect(imageLayer.dimensions.width).toBe(10);
    expect(imageLayer.dimensions.height).toBe(15);

    imageLayer = layeredDesignerFake
      .selectCard({
        width: 100,
        height: 200,
      })
      .getLayer();

    expect(imageLayer.dimensions.width).toBe(5);
    expect(imageLayer.dimensions.height).toBe(7.5);
  });

  // TODO: skipped for now, we have to rewrite this and its expectation when we implement the new scope for resize
  it.skip('has to resize properly for consecutive card resizes with three cards + user resize', () => {
    const layeredDesignerFake = new LayeredDesignerFake();

    let imageLayer = layeredDesignerFake
      .setLayer(createImageLayer())
      .selectCard({
        width: 100,
        height: 200,
      })
      .setLayerDimension(
        {
          width: 2,
          height: 3,
        },
        {
          hasToOverWriteBase: true,
        }
      )
      .selectCard({
        width: 200,
        height: 400,
      })
      .resizeLayerAsUserAction({
        width: 10,
        height: 15,
      })
      .getLayer();

    expect(imageLayer.dimensions.width).toBe(10);
    expect(imageLayer.dimensions.height).toBe(15);

    imageLayer = layeredDesignerFake
      .selectCard({
        width: 700,
        height: 600,
      })
      .resizeLayerAsUserAction({
        width: 30,
        height: 45,
      })
      .getLayer();

    expect(imageLayer.dimensions.width).toBe(30);
    expect(imageLayer.dimensions.height).toBe(45);

    // the resize ratio is 3 (600/200), so we have to do 30/3 and 45/3
    imageLayer = layeredDesignerFake
      .selectCard({
        width: 100,
        height: 200,
      })
      .getLayer();

    // NOW: assert missing
    expect(imageLayer.dimensions.width).toBe(10);
    expect(imageLayer.dimensions.height).toBe(15);
  });

  // TODO: skipped for now, we have to rewrite this and its expectation when we implement the new scope for resize
  it.skip('has to resize properly for consecutive card resizes having cards that do not apply resize in the middle', () => {
    const layeredDesignerFake = new LayeredDesignerFake();

    let imageLayer = layeredDesignerFake
      .setLayer(createImageLayer())
      .selectCard({
        width: 100,
        height: 200,
      })
      .setLayerDimension(
        {
          width: 1,
          height: 2,
        },
        {
          hasToOverWriteBase: true,
        }
      )
      // no auto resize
      .selectCard({
        width: 100,
        height: 300,
      })
      .resizeLayerAsUserAction({
        width: 2,
        height: 4,
      })
      .getLayer();

    expect(imageLayer.dimensions.width).toBe(2);
    expect(imageLayer.dimensions.height).toBe(4);

    imageLayer = layeredDesignerFake
      // no auto resize
      .selectCard({
        width: 100,
        height: 200,
      })
      .getLayer();

    expect(imageLayer.dimensions.width).toBe(2);
    expect(imageLayer.dimensions.height).toBe(4);

    // resize ratio is 100/200 (we assume that our base is 100x200)
    imageLayer = layeredDesignerFake
      .selectCard({
        width: 300,
        height: 100,
      })
      .getLayer();

    // IS THIS THE EXPECTED?
    // expect(imageLayer.dimensions.width).toBe(1);
    // expect(imageLayer.dimensions.height).toBeCloseTo(2);

    // CURRENT IMPLEMENTATION
    // expect(imageLayer.dimensions.width).toBeCloseTo(0.666);
    // expect(imageLayer.dimensions.height).toBeCloseTo(1.33);

    imageLayer = layeredDesignerFake
      .selectCard({
        width: 100,
        height: 200,
      })
      .getLayer();

    // we expect to have the same dimensions than before,
    // we didn't applied user transformations within
    // HERE IS FAILING
    expect(imageLayer.dimensions.width).toBe(2);
    expect(imageLayer.dimensions.height).toBe(4);
  });
});
