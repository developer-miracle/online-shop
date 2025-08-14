import path from "path"
import { Component } from "react"

export default class RouteModel {
    public path: string
    public name: string
    public visible: boolean
    public Component: (() => JSX.Element) | React.ComponentType<Readonly<any>>
    constructor(
        path: string, name: string,
        Component: (() => JSX.Element) | React.ComponentType<Readonly<any>>,
        visible: boolean
    ) {
        this.path = path
        this.name = name
        this.Component = Component
        this.visible = visible
    }
}