import { PCBSensorConfiguration } from '@/client/types.gen.ts';
import { Sensor } from '@/stores/hardwareStore/classes/Sensor.ts';

export type TAssignedSensor = {
  channel: number,
  sensor: Sensor
}

export class HolderConfig {
  public name: string
  public id: string
  public sensors: Array<TAssignedSensor>

  /** The configuration as the API sent it, to send it back when measuring */
  public configuration?: PCBSensorConfiguration

  constructor(
    name: string,
    id: string,
    sensors: Array<TAssignedSensor> = [],
    configuration?: PCBSensorConfiguration
  ) {
    this.configuration = configuration
    this.name = name
    this.id = id
    this.sensors = sensors
  }

  public toJSON() {
    return {
      name: this.name,
      id: this.id,
      sensors: this.sensors,
      configuration: this.configuration,
      classtype: 'Holder'
    }
  }
}