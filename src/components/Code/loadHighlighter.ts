import { lazyValue } from '@utils/lazyValue'

export const highlighter = lazyValue(() => import('./highlight').then((module) => module.highlightLine))
