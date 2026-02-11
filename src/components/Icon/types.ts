import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import type { FontAwesomeIconProps } from '@fortawesome/vue-fontawesome'
export interface IconProps extends FontAwesomeIconProps {
  type?: 'primary' | 'success' | 'info' | 'warning' | 'danger'
  color?: string
}
