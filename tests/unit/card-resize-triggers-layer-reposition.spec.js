import { ANCHOR_POSITIONS } from '@/creative-studio/domain/layered-designer/models/Layer';
import { createImageLayer, createTextLayer, LayeredDesignerFake } from './util';

describe.skip('card resize triggers layer reposition', () => {
  it('has to change the position of image layers', () => {
    const layeredDesignerFake = new LayeredDesignerFake();

    const imageLayer = layeredDesignerFake
      .setLayer(createImageLayer())
      .selectCard({
        width: 4,
        height: 4,
      })
      .positionLayer({
        left: 2,
        top: 1,
      })
      .selectCard({
        width: 8,
        height: 23,
      })
      .getLayer();

    expect(imageLayer.position.left).toBe(4);
    expect(imageLayer.position.top).toBe(5.75);
  });

  it('has to change the position of text layers', () => {
    const layeredDesignerFake = new LayeredDesignerFake();

    const textLayer = layeredDesignerFake
      .setLayer(createTextLayer())
      .selectCard({
        width: 6,
        height: 8,
      })
      .positionLayer({
        left: 3,
        top: 2,
      })
      .selectCard({
        width: 12,
        height: 17,
      })
      .getLayer();

    expect(textLayer.position.left).toBe(6);
    expect(textLayer.position.top).toBe(4.25);
  });

  describe('with anchor', () => {
    it('has to preserve the left position when left anchored', () => {
      const layeredDesignerFake = new LayeredDesignerFake();

      const layer = layeredDesignerFake
        .setLayer(createImageLayer())
        .selectCard({
          width: 4,
          height: 4,
        })
        .positionLayer({
          left: 2,
          top: 1,
        })
        .anchorLayer(ANCHOR_POSITIONS.LEFT)
        // resize by width ratio of 1.25
        .selectCard({
          width: 8,
          height: 5,
        })
        .getLayer();

      expect(layer.position.left).toBe(2);
      expect(layer.position.top).toBe(1.25);
    });

    it('has to preserve the top position when top anchored', () => {
      const layeredDesignerFake = new LayeredDesignerFake();

      const layer = layeredDesignerFake
        .setLayer(createImageLayer())
        .selectCard({
          width: 4,
          height: 4,
        })
        .positionLayer({
          left: 2,
          top: 1,
        })
        .anchorLayer(ANCHOR_POSITIONS.TOP)
        // resize by width ratio of 1.25
        .selectCard({
          width: 8,
          height: 23,
        })
        .getLayer();

      expect(layer.position.left).toBe(4);
      expect(layer.position.top).toBe(1);
    });

    it('has to preserve the right distance when right anchored', () => {
      const initialCardDimension = {
        width: 4,
        height: 4,
      };

      const initialLayerPosition = {
        left: 2,
        top: 1,
      };

      const initialLayerDimension = {
        width: 1,
        height: 1,
      };

      const cardNewDimensions = {
        width: 8,
        height: 23,
      };

      const layeredDesignerFake = new LayeredDesignerFake();

      const layer = layeredDesignerFake
        .setLayer(createImageLayer())
        .selectCard(initialCardDimension)
        .positionLayer(initialLayerPosition)
        .setLayerDimension(initialLayerDimension)
        // resize by width ratio of 2
        .anchorLayer(ANCHOR_POSITIONS.RIGHT)
        .selectCard(cardNewDimensions)
        .getLayer();

      const oldRightDistance = Math.abs(
        initialCardDimension.width -
          (initialLayerPosition.left + initialLayerDimension.width)
      );
      const newRightDistance = Math.abs(
        cardNewDimensions.width - (layer.position.left + layer.dimensions.width)
      );

      expect(newRightDistance).toBe(oldRightDistance);
    });

    it('has to preserve the bottom distance when bottom anchored', () => {
      const initialCardDimension = {
        width: 4,
        height: 4,
      };

      const initialLayerPosition = {
        left: 2,
        top: 1,
      };

      const initialLayerDimension = {
        width: 1,
        height: 1,
      };

      const cardNewDimensions = {
        width: 8,
        height: 23,
      };

      const layeredDesignerFake = new LayeredDesignerFake();

      const layer = layeredDesignerFake
        .setLayer(createImageLayer())
        .selectCard(initialCardDimension)
        .positionLayer(initialLayerPosition)
        .setLayerDimension(initialLayerDimension)
        // resize by width ratio of 2
        .anchorLayer(ANCHOR_POSITIONS.BOTTOM)
        .selectCard(cardNewDimensions)
        .getLayer();

      const oldBottomDistance = Math.abs(
        initialCardDimension.height -
          (initialLayerPosition.top + initialLayerDimension.height)
      );
      const newBottomDistance = Math.abs(
        cardNewDimensions.height -
          (layer.position.top + layer.dimensions.height)
      );

      expect(newBottomDistance).toBe(oldBottomDistance);
    });

    it('has to preserve the top and left positions when top-left anchored', () => {
      const initialCardDimension = {
        width: 4,
        height: 4,
      };

      const initialLayerPosition = {
        left: 2,
        top: 1,
      };

      const initialLayerDimension = {
        width: 1,
        height: 1,
      };

      const cardNewDimensions = {
        width: 8,
        height: 23,
      };

      const layeredDesignerFake = new LayeredDesignerFake();

      const layer = layeredDesignerFake
        .setLayer(createImageLayer())
        .selectCard(initialCardDimension)
        .positionLayer(initialLayerPosition)
        .setLayerDimension(initialLayerDimension)
        // resize by width ratio of 2
        .anchorLayer(ANCHOR_POSITIONS.TOP_LEFT)
        .selectCard(cardNewDimensions)
        .getLayer();

      expect(layer.position.left).toBe(2);
      expect(layer.position.top).toBe(1);
    });

    it('has to preserve the top position and right distance when top-right anchored', () => {
      const initialCardDimension = {
        width: 4,
        height: 4,
      };

      const initialLayerPosition = {
        left: 2,
        top: 1,
      };

      const initialLayerDimension = {
        width: 1,
        height: 1,
      };

      const cardNewDimensions = {
        width: 8,
        height: 23,
      };

      const layeredDesignerFake = new LayeredDesignerFake();

      const layer = layeredDesignerFake
        .setLayer(createImageLayer())
        .selectCard(initialCardDimension)
        .positionLayer(initialLayerPosition)
        .setLayerDimension(initialLayerDimension)
        // resize by width ratio of 2
        .anchorLayer(ANCHOR_POSITIONS.TOP_RIGHT)
        .selectCard(cardNewDimensions)
        .getLayer();

      const oldRightDistance = Math.abs(
        initialCardDimension.width -
          (initialLayerPosition.left + initialLayerDimension.width)
      );
      const newRightDistance = Math.abs(
        cardNewDimensions.width - (layer.position.left + layer.dimensions.width)
      );

      expect(newRightDistance).toBe(oldRightDistance);
      expect(layer.position.top).toBe(1);
    });

    it('has to preserve the bottom and right distances when bottom-right anchored', () => {
      const initialCardDimension = {
        width: 4,
        height: 4,
      };

      const initialLayerPosition = {
        left: 2,
        top: 1,
      };

      const initialLayerDimension = {
        width: 1,
        height: 1,
      };

      const cardNewDimensions = {
        width: 8,
        height: 23,
      };

      const layeredDesignerFake = new LayeredDesignerFake();

      const layer = layeredDesignerFake
        .setLayer(createImageLayer())
        .selectCard(initialCardDimension)
        .positionLayer(initialLayerPosition)
        .setLayerDimension(initialLayerDimension)
        // resize by width ratio of 2
        .anchorLayer(ANCHOR_POSITIONS.BOTTOM_RIGHT)
        .selectCard(cardNewDimensions)
        .getLayer();

      const oldRightDistance = Math.abs(
        initialCardDimension.width -
          (initialLayerPosition.left + initialLayerDimension.width)
      );
      const newRightDistance = Math.abs(
        cardNewDimensions.width - (layer.position.left + layer.dimensions.width)
      );

      const oldBottomDistance = Math.abs(
        initialCardDimension.height -
          (initialLayerPosition.top + initialLayerDimension.height)
      );
      const newBottomDistance = Math.abs(
        cardNewDimensions.height -
          (layer.position.top + layer.dimensions.height)
      );

      expect(newRightDistance).toBe(oldRightDistance);
      expect(newBottomDistance).toBe(oldBottomDistance);
    });

    it('has to preserve the bottom distance and left position when bottom-left anchored', () => {
      const initialCardDimension = {
        width: 4,
        height: 4,
      };

      const initialLayerPosition = {
        left: 2,
        top: 1,
      };

      const initialLayerDimension = {
        width: 1,
        height: 1,
      };

      const cardNewDimensions = {
        width: 8,
        height: 23,
      };

      const layeredDesignerFake = new LayeredDesignerFake();

      const layer = layeredDesignerFake
        .setLayer(createImageLayer())
        .selectCard(initialCardDimension)
        .positionLayer(initialLayerPosition)
        .setLayerDimension(initialLayerDimension)
        // resize by width ratio of 2
        .anchorLayer(ANCHOR_POSITIONS.BOTTOM_LEFT)
        .selectCard(cardNewDimensions)
        .getLayer();

      const oldBottomDistance = Math.abs(
        initialCardDimension.height -
          (initialLayerPosition.top + initialLayerDimension.height)
      );
      const newBottomDistance = Math.abs(
        cardNewDimensions.height -
          (layer.position.top + layer.dimensions.height)
      );

      expect(newBottomDistance).toBe(oldBottomDistance);
      expect(layer.position.left).toBe(2);
    });
  });
});
