import React from 'react'
export class DataLoader extends React.Component {
  constructor(props) {
    super(props)
    this.state = {data: null, error: null}
  }

  componentDidMount() {
    this.load()
  }

  componentDidUpdate(previousProps) {
    if (!this.dependenciesMatch(previousProps.dependencies)) {
      this.load()
    }
  }

  dependenciesMatch(previousDependencies) {
    const current = this.props.dependencies || []
    const before = previousDependencies || []
    return current.length === before.length && current.every((value, index) => Object.is(value, before[index]))
  }

  async load() {
    this.setState({data: null, error: null})
    try {
      const data = await this.props.loader()
      if (this.props.render) this.setState({data, error: null})
    } catch (error) {
      this.setState({data: null, error})
    }
  }

  render() {
    return this.props.children(this.state)
  }
}

export default DataLoader
