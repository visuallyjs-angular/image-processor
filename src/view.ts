import {
    DEFAULT, EVENT_TAP, EVENT_CLICK, EVENT_DBLCLICK, AnchorLocations, LabelOverlay,
    ArrowOverlay, type BrowserUIModel, type NodeEventCallbackPayload,
    type EdgeEventCallbackPayload, type ModelEventCallbackPayload, type BrowserElement
} from '@visuallyjs/browser-ui'
import { catalog } from './catalog'

import { ProcessorNode } from './app/processor-node'

export function createView(model: () => BrowserUIModel) {
    return {
        nodeTypes: Object.fromEntries(Object.values(catalog).map(op => {
            return [op.id, {
                component: ProcessorNode,
                events: { [EVENT_TAP]: (p: NodeEventCallbackPayload<BrowserElement>) => {
                    if ((p.e?.target as Element | null)?.closest('button,a,input,select')) return
                    model().setSelection(p.obj)
                } }
            }]
        })),
        portTypes: {
            source: { isSource: true, maxConnections: -1, anchor: AnchorLocations.Right },
            target: { isTarget: true, maxConnections: 1, anchor: AnchorLocations.Left }
        },
        edges: {
            [DEFAULT]: {
                detachable: false,
                targetMarker: ArrowOverlay.type,
                overlays: [{
                    type: LabelOverlay.type,
                    options: {
                        label: '×', cssClass: 'delete-edge',
                        events: { [EVENT_CLICK]: (p: EdgeEventCallbackPayload & { edge?: EdgeEventCallbackPayload['obj'] }) => {
                            p.e?.preventDefault()
                            p.e?.stopPropagation()
                            model().removeEdge(p.edge ?? p.obj)
                        } }
                    }
                }],
                events: { [EVENT_DBLCLICK]: (p: EdgeEventCallbackPayload) => model().removeEdge(p.obj) }
            }
        }
    }
}

export function modelEvents(upload: (id: string) => void) {
    return [
        { event: EVENT_TAP, selector: '.delete-node', callback: (p: ModelEventCallbackPayload) => {
            p.model.removeNode(p.objectInfo.obj)
        } },
        { event: EVENT_TAP, selector: '.upload-image', callback: (p: ModelEventCallbackPayload) => {
            upload(p.objectInfo.obj.id)
        } }
    ]
}
