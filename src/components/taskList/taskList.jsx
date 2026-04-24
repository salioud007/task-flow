import { TaskItem } from '../task-item/taskItem'
import styles from './TaskList.module.css'

export const TaskList = ({
  tasksList,
  editTask,
  deleteTask,
  incompletedTask
}) => {

  const taskList = tasksList.map((task) => (
    <TaskItem
      key={task.id}
      task={task}
      editTask={editTask}
      deleteTask={deleteTask}
    />
  ))

  if (taskList && taskList.length > 0) {
    return (
      <div className="box">
        <h2 className={styles.title}>
          {incompletedTask > 0 && (
            <>Il te reste encore <span className="important">{incompletedTask}</span> taches à accomplir</>
          )}

          {incompletedTask === 0 && (
            <>Genial tu as accompli toutes tes taches</>
          )}
        </h2>

        <ul className={styles.container}>
          {taskList}
        </ul>
      </div>
    ) 
  }

  return (
    <div className="box">
      <h2 className={styles.emptyState}>
        Salut, tu n'as rien à faire ! Profite de ton temps libre !
      </h2>
    </div>
  )
}
