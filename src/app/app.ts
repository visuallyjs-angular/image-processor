import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, inject } from '@angular/core'
import { SurfaceComponent, VisuallyJsModule } from '@visuallyjs/browser-ui-angular'
import { createProcessor } from '../processor'
import { catalog, groups, nodeData } from '../catalog'
import type { DataGeneratorFunction, Node, Group } from '@visuallyjs/browser-ui'
@Component({ selector: 'app-root', imports: [VisuallyJsModule], templateUrl: './app.html' })
export class App implements AfterViewInit, OnDestroy {
    @ViewChild(SurfaceComponent) canvas!: SurfaceComponent
    private root = inject(ElementRef)
    processor = createProcessor('dataset.json')
    readonly sections = groups.map(group => ({
        group, items: Object.values(catalog).filter(op => op.id.startsWith(group + '.'))
    }))
    readonly generate: DataGeneratorFunction = el => nodeData(el.getAttribute('data-vjs-type')!)
    readonly category = (node: Node | Group) => node.type.split('.')[0]
    private dispose?: () => void
    ngAfterViewInit() { this.dispose = this.processor.attach(this.canvas.surface, this.root.nativeElement, document.baseURI) }
    ngOnDestroy() { this.dispose?.() }
}
