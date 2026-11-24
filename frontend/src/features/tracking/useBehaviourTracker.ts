
import { useCallback, useEffect, useRef, useState } from 'react'
import type { TaskBehaviourMetrics } from '../../types/models/session'

interface MousePoint {
  x: number
  y: number
}

const DIRECTION_CHANGE_THRESHOLD = Math.PI / 2
const MINIMUM_MOUSE_MOVEMENT = 2
const SCROLL_ACTION_GAP_MS = 500

export function useBehaviourTracker() {
  const containerRef = useRef<HTMLDivElement>(null)

  // Task timing
  const startTimeRef = useRef(0)

  // Behaviour metric counters
  const errorCountRef = useRef(0)
  const helpClickCountRef = useRef(0)
  const misclickCountRef = useRef(0)
  const formCorrectionCountRef = useRef(0)
  const scrollCountRef = useRef(0)
  const hesitationTimeSecRef = useRef(0)

  // Mouse movement tracking
  const lastMousePointRef = useRef<MousePoint | null>(null)
  const previousDirectionRef = useRef<number | null>(null)
  const mouseMovementDistanceRef = useRef(0)
  const directionChangesRef = useRef(0)
  const directionComparisonsRef = useRef(0)

  // Hesitation tracking
  const lastFocusTimeRef = useRef<number | null>(null)
  const hesitationRecordedRef = useRef(false)

  // Scroll tracking
  const lastScrollEventTimeRef = useRef<number | null>(null)

  // Display values
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [jitterScore, setJitterScore] = useState(0)

  useEffect(() => {
    startTimeRef.current = performance.now()

    const timer = window.setInterval(() => {
      setElapsedSeconds(
        Math.floor((performance.now() - startTimeRef.current) / 1000)
      )
    }, 250)

    const container = containerRef.current

    if (!container) {
      return () => window.clearInterval(timer)
    }

    // Track mouse movement and direction changes
    const handlePointerMove = (event: PointerEvent) => {
      const currentPoint: MousePoint = {
        x: event.clientX,
        y: event.clientY,
      }

      const previousPoint = lastMousePointRef.current

      if (previousPoint) {
        const dx = currentPoint.x - previousPoint.x
        const dy = currentPoint.y - previousPoint.y

        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance >= MINIMUM_MOUSE_MOVEMENT) {
          mouseMovementDistanceRef.current += distance

          const direction = Math.atan2(dy, dx)
          const previousDirection = previousDirectionRef.current

          if (previousDirection !== null) {
            let difference = Math.abs(direction - previousDirection)

            if (difference > Math.PI) {
              difference = 2 * Math.PI - difference
            }

            directionComparisonsRef.current += 1

            if (difference > DIRECTION_CHANGE_THRESHOLD) {
              directionChangesRef.current += 1
            }

            const score =
              directionComparisonsRef.current > 0
                ? directionChangesRef.current /
                  directionComparisonsRef.current
                : 0

            setJitterScore(Number(score.toFixed(3)))
          }

          previousDirectionRef.current = direction
          lastMousePointRef.current = currentPoint
        }
      } else {
        lastMousePointRef.current = currentPoint
      }
    }

    // Count distinct scrolling actions.
    // Scroll events within 500 ms are treated as one action.
    const handleScroll = () => {
      const currentTime = performance.now()
      const previousScrollTime = lastScrollEventTimeRef.current

      if (
        previousScrollTime === null ||
        currentTime - previousScrollTime > SCROLL_ACTION_GAP_MS
      ) {
        scrollCountRef.current += 1
      }

      lastScrollEventTimeRef.current = currentTime
    }

    // Start hesitation measurement when a form field receives focus.
    const handleFocus = (event: FocusEvent) => {
      const target = event.target

      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      ) {
        lastFocusTimeRef.current = performance.now()
        hesitationRecordedRef.current = false
      }
    }

    // Record the time taken to make the first input after focusing.
    const handleFirstInput = () => {
      if (
        lastFocusTimeRef.current !== null &&
        !hesitationRecordedRef.current
      ) {
        const delay =
          (performance.now() - lastFocusTimeRef.current) / 1000

        hesitationTimeSecRef.current += delay
        hesitationRecordedRef.current = true
      }
    }

    // Count actual deletion operations in input fields.
    const handleCorrection = (event: InputEvent) => {
      const target = event.target

      if (
        (target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement) &&
        (event.inputType === 'deleteContentBackward' ||
          event.inputType === 'deleteContentForward' ||
          event.inputType.startsWith('delete'))
      ) {
        formCorrectionCountRef.current += 1
      }
    }

    container.addEventListener('pointermove', handlePointerMove)
    container.addEventListener('scroll', handleScroll, true)
    container.addEventListener('focusin', handleFocus)
    container.addEventListener('input', handleFirstInput)
    container.addEventListener('beforeinput', handleCorrection)

    return () => {
      window.clearInterval(timer)

      container.removeEventListener('pointermove', handlePointerMove)
      container.removeEventListener('scroll', handleScroll, true)
      container.removeEventListener('focusin', handleFocus)
      container.removeEventListener('input', handleFirstInput)
      container.removeEventListener('beforeinput', handleCorrection)
    }
  }, [])

  // Record a task validation error.
  const recordError = useCallback(() => {
    errorCountRef.current += 1
  }, [])

  // Record a help button click.
  const recordHelpClick = useCallback(() => {
    helpClickCountRef.current += 1
  }, [])

  // Record a confirmed incorrect click.
  const recordMisclick = useCallback(() => {
    misclickCountRef.current += 1
  }, [])

  // Collect the final task metrics.
  const finishTracking = useCallback(
    (taskCompleted: boolean): TaskBehaviourMetrics => {
      const directionComparisons = directionComparisonsRef.current

      const mouseJitterScore =
        directionComparisons > 0
          ? Number(
              (
                directionChangesRef.current / directionComparisons
              ).toFixed(3)
            )
          : 0

      return {
        taskCompletionTimeSec: Number(
          ((performance.now() - startTimeRef.current) / 1000).toFixed(2)
        ),

        errorCount: errorCountRef.current,

        hesitationTimeSec: Number(
          hesitationTimeSecRef.current.toFixed(2)
        ),

        helpClickCount: helpClickCountRef.current,

        misclickCount: misclickCountRef.current,

        formCorrectionCount: formCorrectionCountRef.current,

        scrollCount: scrollCountRef.current,

        mouseMovementDistance: Number(
          mouseMovementDistanceRef.current.toFixed(2)
        ),

        mouseDirectionChanges: directionChangesRef.current,

        mouseJitterScore,

        taskCompleted,
      }
    },
    []
  )

  return {
    containerRef,
    recordError,
    recordHelpClick,
    recordMisclick,
    finishTracking,
    elapsedSeconds,
    jitterScore,
  }
}
